import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Layout, a7 as X, a as cn } from "./index-BQuUBJvS.js";
import { N as NeonButton } from "./NeonButton-B-xSZbY5.js";
import { S as StatusBadge, C as ChevronRight } from "./StatusBadge-Su3hIcpR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const MOCK_TICKETS = [
  {
    id: "TKT-001",
    subject: "Room password not visible",
    description: "I joined Steel Cage Duos but room password is not showing even after match time.",
    status: "RESOLVED",
    createdAt: "2 days ago",
    messages: [
      {
        id: "m1",
        text: "Room password not visible even after match time.",
        isUser: true,
        time: "2d ago"
      },
      {
        id: "m2",
        text: "Hi! We've investigated and the room details had a delay. Your match has been marked resolved with full prize credited.",
        isUser: false,
        time: "2d ago"
      },
      {
        id: "m3",
        text: "Thank you! Received the prize.",
        isUser: true,
        time: "2d ago"
      }
    ]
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
        time: "1d ago"
      },
      {
        id: "m2",
        text: "We're looking into this with our payment team. Please allow 2-4 more hours.",
        isUser: false,
        time: "1d ago"
      }
    ]
  }
];
const ADMIN_RESPONSES = [
  "Thanks for reaching out! Our team is reviewing your issue.",
  "Could you please share more details or a screenshot?",
  "We've escalated this to our technical team.",
  "Please allow 15-30 minutes for this to be resolved.",
  "Your issue has been noted. We'll update you shortly."
];
const INITIAL_CHAT = [
  {
    id: "c0",
    text: "👋 Hey! I'm here to help. What's your issue today?",
    isUser: false,
    time: "Just now"
  }
];
const FAQ_ITEMS = [
  {
    id: "faq1",
    q: "How do I join a tournament?",
    a: "Go to Tournaments, select one, pay the entry fee from your wallet, and join before slots fill up."
  },
  {
    id: "faq2",
    q: "When are winnings credited?",
    a: "Winnings are credited within 30 minutes of match result verification."
  },
  {
    id: "faq3",
    q: "How do I withdraw money?",
    a: "Go to Wallet → Withdraw. Enter your UPI ID and amount. Processed within 24 hours."
  },
  {
    id: "faq4",
    q: "What if I face a technical issue during a match?",
    a: "Take a screenshot and raise a support ticket immediately. Our team reviews within 2 hours."
  },
  {
    id: "faq5",
    q: "Is there an anti-cheat system?",
    a: "Yes. All results require screenshot proof. Suspicious activity is auto-flagged and reviewed."
  }
];
function ticketStatusVariant(s) {
  if (s === "OPEN") return "upcoming";
  if (s === "IN_PROGRESS") return "pending";
  return "success";
}
function SupportPage() {
  const [view, setView] = reactExports.useState("HOME");
  const [chatMessages, setChatMessages] = reactExports.useState(INITIAL_CHAT);
  const [chatInput, setChatInput] = reactExports.useState("");
  const [tickets, setTickets] = reactExports.useState(MOCK_TICKETS);
  const [selectedTicket, setSelectedTicket] = reactExports.useState(null);
  const [ticketSubject, setTicketSubject] = reactExports.useState("");
  const [ticketDesc, setTicketDesc] = reactExports.useState("");
  const [ticketReply, setTicketReply] = reactExports.useState("");
  const chatEndRef = reactExports.useRef(null);
  const sendChat = () => {
    if (!chatInput.trim()) return;
    const now = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    const userMsg = {
      id: `c${Date.now()}`,
      text: chatInput.trim(),
      isUser: true,
      time: now
    };
    const adminMsg = {
      id: `ca${Date.now()}`,
      text: ADMIN_RESPONSES[Math.floor(Math.random() * ADMIN_RESPONSES.length)],
      isUser: false,
      time: now
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setTimeout(() => {
      var _a;
      setChatMessages((prev) => [...prev, adminMsg]);
      (_a = chatEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };
  const createTicket = () => {
    if (!ticketSubject.trim() || !ticketDesc.trim()) return;
    const newTicket = {
      id: `TKT-${String(tickets.length + 1).padStart(3, "0")}`,
      subject: ticketSubject.trim(),
      description: ticketDesc.trim(),
      status: "OPEN",
      createdAt: "Just now",
      messages: [
        { id: "m1", text: ticketDesc.trim(), isUser: true, time: "Just now" }
      ]
    };
    setTickets((prev) => [newTicket, ...prev]);
    setTicketSubject("");
    setTicketDesc("");
    setView("TICKET_LIST");
  };
  const sendTicketReply = () => {
    if (!ticketReply.trim() || !selectedTicket) return;
    const now = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    const msg = {
      id: `tr${Date.now()}`,
      text: ticketReply.trim(),
      isUser: true,
      time: now
    };
    const updated = {
      ...selectedTicket,
      messages: [...selectedTicket.messages, msg]
    };
    setSelectedTicket(updated);
    setTickets((prev) => prev.map((t) => t.id === updated.id ? updated : t));
    setTicketReply("");
    setTimeout(() => {
      const adminMsg = {
        id: `tra${Date.now()}`,
        text: "Thank you for the update! Our team will review and get back to you.",
        isUser: false,
        time: now
      };
      const withAdmin = {
        ...updated,
        messages: [...updated.messages, adminMsg]
      };
      setSelectedTicket(withAdmin);
      setTickets(
        (prev) => prev.map((t) => t.id === withAdmin.id ? withAdmin : t)
      );
    }, 1500);
  };
  if (view === "CHAT") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-[calc(100vh-140px)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-4 border-b border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("HOME"),
            className: "text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Back",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "Live Chat" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-accent", children: "● Online — avg 5 min response" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex-1 overflow-y-auto py-4 space-y-3 scrollbar-none",
          "data-ocid": "support.chat.list",
          children: [
            chatMessages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `flex ${msg.isUser ? "justify-end" : "justify-start"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                      msg.isUser ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border/40 text-foreground rounded-bl-sm"
                    ),
                    children: [
                      msg.text,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] opacity-60 mt-1 text-right", children: msg.time })
                    ]
                  }
                )
              },
              msg.id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: chatEndRef })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-3 border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: chatInput,
            onChange: (e) => setChatInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && sendChat(),
            placeholder: "Type your message...",
            className: "flex-1 bg-card border border-border/40 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors",
            "data-ocid": "support.chat.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: sendChat,
            disabled: !chatInput.trim(),
            className: "w-10 h-10 rounded-xl bg-primary flex items-center justify-center disabled:opacity-40 transition-all hover:brightness-110",
            style: { boxShadow: "0 0 12px oklch(0.58 0.32 300 / 0.4)" },
            "data-ocid": "support.chat.send_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 text-primary-foreground" })
          }
        )
      ] })
    ] }) });
  }
  if (view === "TICKET_LIST") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setView("HOME"),
              className: "text-muted-foreground hover:text-foreground transition-colors",
              "aria-label": "Back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-lg uppercase tracking-wider text-foreground", children: "My Tickets" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "primary",
            size: "sm",
            onClick: () => setView("CREATE_TICKET"),
            "data-ocid": "support.create_ticket_button",
            children: "New Ticket"
          }
        )
      ] }),
      tickets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-12 bg-card border border-border/40 rounded-2xl",
          "data-ocid": "support.tickets.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "No tickets yet" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "support.tickets.list", children: tickets.map((ticket, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setSelectedTicket(ticket);
            setView("TICKET_DETAIL");
          },
          className: "w-full bg-card border border-border/40 rounded-2xl p-4 flex items-start gap-3 text-left hover:border-primary/40 transition-colors",
          "data-ocid": `support.tickets.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted/60 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground truncate", children: ticket.subject }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: ticketStatusVariant(ticket.status),
                    label: ticket.status.replace("_", " ")
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: ticket.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-1", children: [
                ticket.id,
                " · ",
                ticket.createdAt
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-1" })
          ]
        },
        ticket.id
      )) })
    ] }) });
  }
  if (view === "CREATE_TICKET") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("TICKET_LIST"),
            className: "text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Back",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-lg uppercase tracking-wider text-foreground", children: "New Ticket" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "support.create_ticket.form", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "ticket-subject",
              className: "block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2",
              children: "Subject"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "ticket-subject",
              type: "text",
              value: ticketSubject,
              onChange: (e) => setTicketSubject(e.target.value),
              placeholder: "e.g. Room password not visible",
              className: "w-full bg-card border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors",
              "data-ocid": "support.create_ticket.subject_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "ticket-desc",
              className: "block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2",
              children: "Description"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "ticket-desc",
              value: ticketDesc,
              onChange: (e) => setTicketDesc(e.target.value),
              placeholder: "Describe your issue in detail...",
              rows: 5,
              className: "w-full bg-card border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors resize-none",
              "data-ocid": "support.create_ticket.description_textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "primary",
            size: "lg",
            fullWidth: true,
            disabled: !ticketSubject.trim() || !ticketDesc.trim(),
            onClick: createTicket,
            "data-ocid": "support.create_ticket.submit_button",
            children: "Submit Ticket"
          }
        )
      ] })
    ] }) });
  }
  if (view === "TICKET_DETAIL" && selectedTicket) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-[calc(100vh-140px)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-4 border-b border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("TICKET_LIST"),
            className: "text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Back",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground truncate", children: selectedTicket.subject }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: selectedTicket.id })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            variant: ticketStatusVariant(selectedTicket.status),
            label: selectedTicket.status.replace("_", " ")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto py-4 space-y-3 scrollbar-none", children: selectedTicket.messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `flex ${msg.isUser ? "justify-end" : "justify-start"}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                msg.isUser ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border/40 text-foreground rounded-bl-sm"
              ),
              children: [
                msg.text,
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] opacity-60 mt-1 text-right", children: msg.time })
              ]
            }
          )
        },
        msg.id
      )) }),
      selectedTicket.status !== "RESOLVED" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-3 border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: ticketReply,
            onChange: (e) => setTicketReply(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && sendTicketReply(),
            placeholder: "Reply to ticket...",
            className: "flex-1 bg-card border border-border/40 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors",
            "data-ocid": "support.ticket_detail.reply_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: sendTicketReply,
            disabled: !ticketReply.trim(),
            className: "w-10 h-10 rounded-xl bg-primary flex items-center justify-center disabled:opacity-40 transition-all hover:brightness-110",
            style: { boxShadow: "0 0 12px oklch(0.58 0.32 300 / 0.4)" },
            "data-ocid": "support.ticket_detail.send_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 text-primary-foreground" })
          }
        )
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-5 h-5 text-primary" }),
      "Support"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-primary/25 rounded-2xl p-4 flex flex-col gap-3",
          style: { boxShadow: "0 0 20px oklch(0.58 0.32 300 / 0.08)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: "Live Chat" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Avg 5 min response" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "primary",
                size: "sm",
                fullWidth: true,
                onClick: () => setView("CHAT"),
                "data-ocid": "support.live_chat_button",
                children: "Start Chat"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-secondary/25 rounded-2xl p-4 flex flex-col gap-3",
          style: { boxShadow: "0 0 20px oklch(0.58 0.28 200 / 0.08)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-secondary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: "Tickets" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Track your issues" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "outline",
                size: "sm",
                fullWidth: true,
                onClick: () => setView("TICKET_LIST"),
                "data-ocid": "support.tickets_button",
                children: "View Tickets"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base uppercase tracking-wider text-foreground mb-3", children: "FAQ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "bg-card border border-border/40 rounded-2xl overflow-hidden",
          "data-ocid": "support.faq.list",
          children: FAQ_ITEMS.map(({ id, q, a }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "details",
            {
              className: "border-b border-border/30 last:border-0 group",
              "data-ocid": `support.faq.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "flex items-center justify-between px-4 py-3.5 cursor-pointer list-none hover:bg-muted/20 transition-colors", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground pr-3", children: q }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0 transition-transform group-open:rotate-90" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 text-sm text-muted-foreground leading-relaxed", children: a })
              ]
            },
            id
          ))
        }
      )
    ] })
  ] }) });
}
export {
  SupportPage as default
};
