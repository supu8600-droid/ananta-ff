import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, C as CircleCheck, t as toast, W as Wallet, T as Trophy, L as Layout } from "./index-BQuUBJvS.js";
import { M as Modal, L as Lock, C as Check } from "./Modal-BVL-x75L.js";
import { N as NeonButton } from "./NeonButton-B-xSZbY5.js";
import { C as ChevronRight, S as StatusBadge } from "./StatusBadge-Su3hIcpR.js";
import { S as Shield } from "./shield-D0lRfMpq.js";
import { C as Clock } from "./clock-JA1M-m_C.js";
import { C as Copy } from "./copy-BGzRhLqy.js";
import { F as Flame } from "./flame-MLTclOYL.js";
import { S as Swords } from "./swords-lg4laGZg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
const STEP_KEYS = ["pre-join", "confirm", "seat", "details", "success"];
const CONFETTI_ANGLES = [0, 1, 2, 3, 4, 5, 6, 7];
function StepIndicator({ current, total }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 justify-center mb-4", children: STEP_KEYS.slice(0, total).map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `h-1 rounded-full transition-all duration-300 ${i < current ? "bg-accent w-6" : i === current ? "bg-primary w-8" : "bg-muted w-3"}`
    },
    key
  )) });
}
function PreJoinStep({
  tournament,
  walletBalance,
  onConfirm,
  onCancel
}) {
  const canAfford = walletBalance >= tournament.entryFee;
  const remaining = walletBalance - tournament.entryFee;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: 0, total: 5 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-border/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-5 h-5 text-secondary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Wallet Balance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-mono font-bold text-foreground", children: [
          "₹",
          walletBalance.toLocaleString()
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-primary/10 rounded-xl border border-primary/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5 text-primary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Entry Fee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-mono font-bold text-primary", children: [
          "₹",
          tournament.entryFee
        ] })
      ] })
    ] }),
    canAfford ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-3 bg-accent/10 rounded-xl border border-accent/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent mt-0.5 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-accent", children: "Sufficient Balance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          "After joining:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-mono", children: [
            "₹",
            remaining.toLocaleString()
          ] }),
          " ",
          "remaining"
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-3 bg-destructive/10 rounded-xl border border-destructive/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive mt-0.5 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-destructive", children: "Insufficient Balance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          "You need",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-destructive font-mono", children: [
            "₹",
            (tournament.entryFee - walletBalance).toLocaleString()
          ] }),
          " ",
          "more. Add funds to your wallet."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "ghost",
          fullWidth: true,
          onClick: onCancel,
          "data-ocid": "join_flow.prejoin.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        NeonButton,
        {
          variant: "primary",
          fullWidth: true,
          disabled: !canAfford,
          onClick: onConfirm,
          "data-ocid": "join_flow.prejoin.confirm_button",
          children: [
            "Continue ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          ]
        }
      )
    ] })
  ] });
}
function ConfirmStep({
  tournament,
  onConfirm,
  onBack,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: 1, total: 5 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border/40 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 px-4 py-3 border-b border-border/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-sm tracking-wider text-foreground", children: tournament.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          tournament.gameMode,
          " • ",
          tournament.map,
          " • ",
          tournament.roomType
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/30", children: [
        {
          label: "Entry Fee",
          value: `₹${tournament.entryFee}`,
          color: "text-destructive"
        },
        {
          label: "Prize Pool",
          value: `₹${tournament.prizePool.toLocaleString()}`,
          color: "text-accent"
        },
        {
          label: "Per Kill Reward",
          value: `₹${tournament.perKillReward}`,
          color: "text-accent"
        },
        {
          label: "Total Slots",
          value: `${tournament.totalSlots}`,
          color: "text-foreground"
        }
      ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between px-4 py-2.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm font-mono font-bold ${color}`, children: value })
          ]
        },
        label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-3 bg-destructive/10 rounded-xl border border-destructive/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive mt-0.5 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-semibold", children: "No refund after match starts." }),
        " ",
        "Entry fee will be deducted from your wallet immediately upon confirmation."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "ghost",
          fullWidth: true,
          onClick: onBack,
          disabled: loading,
          "data-ocid": "join_flow.confirm.cancel_button",
          children: "Back"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "primary",
          fullWidth: true,
          loading,
          onClick: onConfirm,
          className: "shadow-[0_0_20px_oklch(var(--primary)/0.4)]",
          "data-ocid": "join_flow.confirm.confirm_button",
          children: "Confirm Join"
        }
      )
    ] })
  ] });
}
function JoinFlow({
  tournament,
  walletBalance,
  onClose,
  onSuccess
}) {
  const [step, setStep] = reactExports.useState("PRE_JOIN");
  const [selectedSeat, setSelectedSeat] = reactExports.useState(null);
  const [gameUID, setGameUID] = reactExports.useState("");
  const [inGameName, setInGameName] = reactExports.useState("");
  const [uidError, setUidError] = reactExports.useState("");
  const [nameError, setNameError] = reactExports.useState("");
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [submitLoading, setSubmitLoading] = reactExports.useState(false);
  const BOOKED_SEATS = [
    3,
    7,
    12,
    15,
    18,
    22,
    27,
    31,
    35,
    40,
    44,
    48,
    53,
    57,
    61,
    66,
    70,
    75,
    79,
    83,
    88,
    92,
    95,
    98
  ];
  const handleConfirm = reactExports.useCallback(() => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      setStep("SEAT_SELECT");
    }, 1200);
  }, []);
  const handleSubmitDetails = reactExports.useCallback(() => {
    let valid = true;
    if (!gameUID.trim() || gameUID.trim().length < 6) {
      setUidError("Enter a valid Game UID (min 6 characters)");
      valid = false;
    } else {
      setUidError("");
    }
    if (!inGameName.trim() || inGameName.trim().length < 2) {
      setNameError("Enter your in-game name (min 2 characters)");
      valid = false;
    } else {
      setNameError("");
    }
    if (!valid) return;
    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
      setStep("SUCCESS");
    }, 1500);
  }, [gameUID, inGameName]);
  const stepTitles = {
    PRE_JOIN: "Wallet Check",
    CONFIRM: "Confirm Entry",
    SEAT_SELECT: "Pick Your Seat",
    PLAYER_DETAILS: "Player Details",
    SUCCESS: ""
  };
  if (step === "SUCCESS") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        open: true,
        onClose: onSuccess,
        size: "md",
        "data-ocid": "join_flow.success.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-20 h-20 mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-accent/20 border-2 border-accent/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-accent" }) }),
            CONFETTI_ANGLES.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute w-1.5 h-1.5 rounded-full bg-accent animate-ping",
                style: {
                  top: `${50 + 45 * Math.sin(i * Math.PI * 2 / 8)}%`,
                  left: `${50 + 45 * Math.cos(i * Math.PI * 2 / 8)}%`,
                  animationDelay: `${i * 0.15}s`,
                  transform: "translate(-50%, -50%)"
                }
              },
              `confetti-${i}`
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-accent tracking-wider", children: "YOU'RE IN!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: tournament.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl border border-border/30 divide-y divide-border/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Seat Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-black text-primary text-lg", children: [
                "#",
                selectedSeat
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Entry Fee Deducted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-destructive text-sm", children: [
                "-₹",
                tournament.entryFee
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "New Balance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-accent text-sm", children: [
                "₹",
                (walletBalance - tournament.entryFee).toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Room ID & Password will be revealed",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary font-semibold", children: "10 minutes before match" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "primary",
              fullWidth: true,
              onClick: () => {
                onSuccess();
                toast.success(
                  "Joined successfully! Good luck!",
                  "Tournament Joined"
                );
              },
              "data-ocid": "join_flow.success.close_button",
              children: "View My Matches"
            }
          )
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Modal, { open: true, onClose, title: stepTitles[step], size: "md", children: [
    step === "PRE_JOIN" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PreJoinStep,
      {
        tournament,
        walletBalance,
        onConfirm: () => setStep("CONFIRM"),
        onCancel: onClose
      }
    ),
    step === "CONFIRM" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmStep,
      {
        tournament,
        onConfirm: handleConfirm,
        onBack: () => setStep("PRE_JOIN"),
        loading: confirmLoading
      }
    ),
    step === "SEAT_SELECT" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: 2, total: 5 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-secondary/50 border border-secondary/70 inline-block" }),
            "Available"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-primary border border-primary/70 inline-block" }),
            "Selected"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-muted border border-border/40 inline-block" }),
            "Booked"
          ] })
        ] }),
        selectedSeat && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-semibold", children: [
          "Seat #",
          selectedSeat
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-10 gap-1 p-3 bg-muted/20 rounded-xl border border-border/30 max-h-56 overflow-y-auto", children: Array.from({ length: 100 }, (_, i) => i + 1).map((seat) => {
        const isBooked = BOOKED_SEATS.includes(seat);
        const isSelected = selectedSeat === seat;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: isBooked,
            onClick: () => setSelectedSeat(seat),
            className: `w-full aspect-square rounded-sm text-[9px] font-bold transition-all duration-150 ${isBooked ? "bg-muted border border-border/30 text-muted-foreground/40 cursor-not-allowed" : isSelected ? "bg-primary border border-primary/80 text-primary-foreground shadow-[0_0_8px_oklch(var(--primary)/0.5)]" : "bg-secondary/30 border border-secondary/50 text-secondary hover:bg-secondary/60 hover:border-secondary cursor-pointer"}`,
            "aria-label": `Seat ${seat}${isBooked ? " (booked)" : isSelected ? " (selected)" : ""}`,
            "data-ocid": `join_flow.seat.${seat}`,
            children: seat
          },
          seat
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        tournament.joinedCount,
        " / ",
        tournament.totalSlots,
        " seats filled"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "ghost",
            fullWidth: true,
            onClick: () => setStep("CONFIRM"),
            "data-ocid": "join_flow.seat.back_button",
            children: "Back"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "primary",
            fullWidth: true,
            disabled: !selectedSeat,
            onClick: () => setStep("PLAYER_DETAILS"),
            "data-ocid": "join_flow.seat.proceed_button",
            children: "Proceed"
          }
        )
      ] })
    ] }),
    step === "PLAYER_DETAILS" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: 3, total: 5 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              htmlFor: "gameUID",
              className: "block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider",
              children: [
                "Game UID ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "gameUID",
              type: "text",
              value: gameUID,
              onChange: (e) => setGameUID(e.target.value),
              onBlur: () => {
                if (!gameUID.trim() || gameUID.trim().length < 6)
                  setUidError("Enter a valid Game UID (min 6 characters)");
                else setUidError("");
              },
              placeholder: "e.g. 1234567890",
              className: `w-full px-3 py-2.5 bg-muted/40 border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all ${uidError ? "border-destructive/60 focus:ring-destructive/40" : "border-border/40 focus:ring-primary/40 focus:border-primary/50"}`,
              "data-ocid": "join_flow.details.uid_input"
            }
          ),
          uidError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-destructive mt-1 flex items-center gap-1",
              "data-ocid": "join_flow.details.uid_field_error",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                " ",
                uidError
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              htmlFor: "inGameName",
              className: "block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider",
              children: [
                "In-Game Name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "inGameName",
              type: "text",
              value: inGameName,
              onChange: (e) => setInGameName(e.target.value),
              onBlur: () => {
                if (!inGameName.trim() || inGameName.trim().length < 2)
                  setNameError("Enter your in-game name (min 2 characters)");
                else setNameError("");
              },
              placeholder: "e.g. SNIPER_KING99",
              className: `w-full px-3 py-2.5 bg-muted/40 border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all ${nameError ? "border-destructive/60 focus:ring-destructive/40" : "border-border/40 focus:ring-primary/40 focus:border-primary/50"}`,
              "data-ocid": "join_flow.details.name_input"
            }
          ),
          nameError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-destructive mt-1 flex items-center gap-1",
              "data-ocid": "join_flow.details.name_field_error",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
                " ",
                nameError
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "ghost",
            fullWidth: true,
            onClick: () => setStep("SEAT_SELECT"),
            disabled: submitLoading,
            "data-ocid": "join_flow.details.back_button",
            children: "Back"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "primary",
            fullWidth: true,
            loading: submitLoading,
            onClick: handleSubmitDetails,
            "data-ocid": "join_flow.details.submit_button",
            children: "Submit & Join"
          }
        )
      ] })
    ] })
  ] });
}
const PLACEMENT_OPTIONS = Array.from({ length: 100 }, (_, i) => i + 1);
function MatchResult({
  tournament,
  seatNumber,
  onClose
}) {
  const [kills, setKills] = reactExports.useState(0);
  const [placement, setPlacement] = reactExports.useState(1);
  const [screenshot, setScreenshot] = reactExports.useState(null);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [uploading, setUploading] = reactExports.useState(false);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const calculateWinnings = reactExports.useCallback(() => {
    let winnings = tournament.perKillReward * kills;
    if (placement === 1) winnings += tournament.prizePool * 0.3;
    else if (placement === 2) winnings += tournament.prizePool * 0.15;
    else if (placement === 3) winnings += tournament.prizePool * 0.08;
    else if (placement <= 5) winnings += tournament.prizePool * 0.04;
    else if (placement <= 10) winnings += tournament.prizePool * 0.02;
    return Math.round(winnings);
  }, [kills, placement, tournament]);
  const totalWinnings = calculateWinnings();
  const profit = totalWinnings - tournament.entryFee;
  const handleFileSelect = (file) => {
    setScreenshot(file);
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };
  const handleDrop = (e) => {
    var _a;
    e.preventDefault();
    const file = (_a = e.dataTransfer.files) == null ? void 0 : _a[0];
    if (file == null ? void 0 : file.type.startsWith("image/")) handleFileSelect(file);
  };
  const handleSubmit = () => {
    if (!screenshot) {
      toast.error("Please upload your match screenshot", "Screenshot Required");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2e3);
  };
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: true, onClose, size: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center space-y-4 py-2",
        "data-ocid": "match_result.success.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/20 border-2 border-accent/50 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-8 h-8 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-accent tracking-wider", children: "RESULT SUBMITTED" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Under review by admin" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl border border-border/30 divide-y divide-border/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Kills" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground", children: kills })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Placement" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-foreground", children: [
                "#",
                placement
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Estimated Winnings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-mono font-bold text-sm ${profit >= 0 ? "text-accent" : "text-destructive"}`,
                  children: [
                    profit >= 0 ? "+" : "",
                    "₹",
                    totalWinnings
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Winnings will be credited to your wallet within",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary font-semibold", children: "24 hours" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "primary",
              fullWidth: true,
              onClick: onClose,
              "data-ocid": "match_result.success.close_button",
              children: "Back to Tournaments"
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: true, onClose, title: "Submit Match Result", size: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "match_result.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 bg-muted/30 rounded-xl border border-border/30 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground truncate", children: tournament.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          "Seat #",
          seatNumber,
          " • ",
          tournament.gameMode
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "match-screenshot",
          className: "block text-xs text-muted-foreground font-semibold mb-2 uppercase tracking-wider",
          children: [
            "Match Screenshot ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `w-full relative rounded-xl border-2 border-dashed transition-all cursor-pointer text-left ${screenshot ? "border-accent/60 bg-accent/5" : "border-border/40 bg-muted/20 hover:border-secondary/50 hover:bg-muted/30"}`,
          onClick: () => {
            var _a;
            return (_a = fileRef.current) == null ? void 0 : _a.click();
          },
          onDrop: handleDrop,
          onDragOver: (e) => e.preventDefault(),
          "data-ocid": "match_result.screenshot_dropzone",
          "aria-label": "Upload match screenshot",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "match-screenshot",
                ref: fileRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: (e) => {
                  var _a;
                  const file = (_a = e.target.files) == null ? void 0 : _a[0];
                  if (file) handleFileSelect(file);
                },
                "data-ocid": "match_result.screenshot_upload"
              }
            ),
            screenshot ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: screenshot.name }),
                uploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full bg-accent rounded-full transition-all duration-150",
                      style: { width: `${uploadProgress}%` },
                      "data-ocid": "match_result.upload_progress"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
                    uploadProgress,
                    "% uploaded"
                  ] })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-accent mt-0.5", children: "✓ Upload complete" })
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Tap to upload screenshot" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "JPG, PNG — max 10MB" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "kills",
            className: "block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider",
            children: "Kills (0–99)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "kills",
            type: "number",
            min: 0,
            max: 99,
            value: kills,
            onChange: (e) => setKills(Math.max(0, Math.min(99, Number(e.target.value)))),
            className: "w-full px-3 py-2.5 bg-muted/40 border border-border/40 rounded-xl text-sm text-foreground font-mono font-bold focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all text-center",
            "data-ocid": "match_result.kills_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "placement",
            className: "block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider",
            children: "Placement"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "placement",
              value: placement,
              onChange: (e) => setPlacement(Number(e.target.value)),
              className: "w-full appearance-none px-3 py-2.5 bg-muted/40 border border-border/40 rounded-xl text-sm text-foreground font-mono font-bold focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all pr-8",
              "data-ocid": "match_result.placement_select",
              children: PLACEMENT_OPTIONS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: p, className: "bg-card", children: [
                "#",
                p,
                " Place"
              ] }, p))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl p-3 space-y-2",
        style: {
          background: "linear-gradient(135deg, oklch(var(--accent)/0.08), oklch(var(--primary)/0.05))",
          border: "1px solid oklch(var(--accent)/0.25)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: "Auto-Calculated" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                "Kill Rewards (",
                kills,
                " × ₹",
                tournament.perKillReward,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                "₹",
                kills * tournament.perKillReward
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                "Placement Bonus (#",
                placement,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                "₹",
                Math.round(totalWinnings - kills * tournament.perKillReward)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/30 pt-1.5 flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Estimated Winnings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-accent text-sm", children: [
                "₹",
                totalWinnings
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Entry Fee" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-destructive", children: [
                "-₹",
                tournament.entryFee
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-border/30 pt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Net Profit" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-mono font-bold text-sm ${profit >= 0 ? "text-accent" : "text-destructive"}`,
                  children: [
                    profit >= 0 ? "+" : "",
                    "₹",
                    profit
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 p-3 bg-destructive/10 rounded-xl border border-destructive/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-semibold", children: "Anti-Cheat Notice:" }),
        " ",
        "Fake results will be auto-flagged and your account may be banned. Screenshot must match reported stats."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "ghost",
          fullWidth: true,
          onClick: onClose,
          disabled: loading,
          "data-ocid": "match_result.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "primary",
          fullWidth: true,
          loading,
          onClick: handleSubmit,
          "data-ocid": "match_result.submit_button",
          children: "Submit Result"
        }
      )
    ] })
  ] }) });
}
const MOCK_ROOM_ID = "FF-8847-2291";
const MOCK_ROOM_PASSWORD = "ALPHA99";
const REVEAL_THRESHOLD_MS = 10 * 60 * 1e3;
function CopyField({
  label,
  value,
  isHidden,
  ocid
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const [visible, setVisible] = reactExports.useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success(`${label} copied!`);
    setTimeout(() => setCopied(false), 2e3);
  };
  const displayValue = isHidden && !visible ? "•".repeat(value.length) : value;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border/40 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-1.5 bg-muted/30 border-b border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold", children: label }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "flex-1 font-mono font-bold text-base tracking-widest",
          style: {
            color: "oklch(var(--secondary))",
            textShadow: "0 0 12px oklch(var(--secondary) / 0.5)"
          },
          children: displayValue
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        isHidden && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setVisible((v) => !v),
            className: "w-8 h-8 rounded-lg bg-muted/40 border border-border/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": visible ? "Hide value" : "Show value",
            "data-ocid": `room_details.${ocid}_toggle`,
            children: visible ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleCopy,
            className: "w-8 h-8 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary/30 transition-colors",
            "aria-label": `Copy ${label}`,
            "data-ocid": `room_details.${ocid}_copy_button`,
            children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] })
  ] });
}
function RoomDetails({ tournament, onClose }) {
  const timeUntilMatch = tournament.matchStartTime.getTime() - Date.now();
  const isRevealed = timeUntilMatch <= REVEAL_THRESHOLD_MS;
  const [secondsLeft, setSecondsLeft] = reactExports.useState(
    Math.max(0, Math.ceil((timeUntilMatch - REVEAL_THRESHOLD_MS) / 1e3))
  );
  reactExports.useEffect(() => {
    if (isRevealed) return;
    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil(
          (tournament.matchStartTime.getTime() - REVEAL_THRESHOLD_MS - Date.now()) / 1e3
        )
      );
      setSecondsLeft(remaining);
      if (remaining === 0) clearInterval(interval);
    }, 1e3);
    return () => clearInterval(interval);
  }, [isRevealed, tournament.matchStartTime]);
  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor(secs % 3600 / 60);
    const s = secs % 60;
    return h > 0 ? `${h}h ${m}m ${s}s` : `${m}m ${s}s`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: true, onClose, title: "Room Details", size: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "room_details.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 bg-muted/30 rounded-xl border border-border/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: tournament.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          tournament.gameMode,
          " • ",
          tournament.map,
          " • ",
          tournament.roomType
        ] })
      ] })
    ] }),
    isRevealed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "space-y-3 p-3 rounded-xl",
          style: {
            background: "linear-gradient(135deg, oklch(var(--secondary)/0.05), oklch(var(--primary)/0.05))",
            border: "1px solid oklch(var(--secondary)/0.3)",
            boxShadow: "0 0 20px oklch(var(--secondary)/0.1), inset 0 0 20px oklch(var(--primary)/0.05)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-accent animate-ping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-accent uppercase tracking-wider", children: "Room Revealed" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CopyField, { label: "Room ID", value: MOCK_ROOM_ID, ocid: "room_id" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CopyField,
              {
                label: "Password",
                value: MOCK_ROOM_PASSWORD,
                isHidden: true,
                ocid: "password"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 p-3 bg-primary/10 rounded-xl border border-primary/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-primary mt-0.5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "Keep room details private." }),
          " ",
          "Do not share Room ID/Password publicly. Match starts at",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-mono", children: tournament.matchStartTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/40 border-2 border-border/40 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "Room Details Locked" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Will be revealed 10 minutes before match" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-center gap-2 px-5 py-3 rounded-xl mx-auto w-fit",
          style: {
            background: "oklch(var(--secondary)/0.1)",
            border: "1px solid oklch(var(--secondary)/0.3)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-secondary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono font-bold text-secondary text-lg",
                "data-ocid": "room_details.countdown",
                children: formatTime(secondsLeft)
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "until reveal" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      NeonButton,
      {
        variant: "ghost",
        fullWidth: true,
        onClick: onClose,
        "data-ocid": "room_details.close_button",
        children: "Close"
      }
    )
  ] }) });
}
const ALL_TOURNAMENTS = [
  {
    id: "t1",
    title: "ALPHA ELITE SERIES",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 50,
    prizePool: 5e4,
    perKillReward: 10,
    totalSlots: 100,
    joinedCount: 78,
    matchStartTime: new Date(Date.now() + 2 * 36e5),
    status: "LIVE",
    roomType: "TPP",
    bannerUrl: "/assets/generated/hero-banner.dim_800x400.jpg"
  },
  {
    id: "t2",
    title: "MIDNIGHT CLASH",
    gameMode: "Duo",
    map: "Purgatory",
    entryFee: 30,
    prizePool: 2e4,
    perKillReward: 8,
    totalSlots: 100,
    joinedCount: 56,
    matchStartTime: new Date(Date.now() + 5 * 36e5),
    status: "UPCOMING",
    roomType: "FPP"
  },
  {
    id: "t3",
    title: "DRAGON SQUAD OPEN",
    gameMode: "Squad",
    map: "Kalahari",
    entryFee: 100,
    prizePool: 1e5,
    perKillReward: 20,
    totalSlots: 100,
    joinedCount: 42,
    matchStartTime: new Date(Date.now() + 8 * 36e5),
    status: "UPCOMING",
    roomType: "TPP"
  },
  {
    id: "t4",
    title: "SNIPER KINGS CUP",
    gameMode: "Solo",
    map: "Bermuda",
    entryFee: 25,
    prizePool: 8e3,
    perKillReward: 5,
    totalSlots: 100,
    joinedCount: 89,
    matchStartTime: new Date(Date.now() + 12 * 36e5),
    status: "UPCOMING",
    roomType: "FPP"
  },
  {
    id: "t5",
    title: "SOLO SUPREMACY",
    gameMode: "Solo",
    map: "Kalahari",
    entryFee: 20,
    prizePool: 1e4,
    perKillReward: 5,
    totalSlots: 100,
    joinedCount: 100,
    matchStartTime: new Date(Date.now() - 2 * 36e5),
    status: "COMPLETED",
    roomType: "TPP"
  },
  {
    id: "t6",
    title: "WEEKEND WARRIORS",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 40,
    prizePool: 25e3,
    perKillReward: 8,
    totalSlots: 100,
    joinedCount: 100,
    matchStartTime: new Date(Date.now() - 5 * 36e5),
    status: "COMPLETED",
    roomType: "TPP"
  }
];
const MY_MATCHES = [
  {
    tournamentId: "t5",
    tournamentTitle: "SOLO SUPREMACY",
    status: "COMPLETED",
    seatNumber: 17,
    entryFee: 20,
    kills: 7,
    placement: 2,
    winnings: 520
  },
  {
    tournamentId: "t1",
    tournamentTitle: "ALPHA ELITE SERIES",
    status: "LIVE",
    seatNumber: 42,
    entryFee: 50
  }
];
const FILTER_TABS = [
  { label: "All", value: "ALL" },
  { label: "Live", value: "LIVE" },
  { label: "Upcoming", value: "UPCOMING" },
  { label: "Completed", value: "COMPLETED" }
];
function TournamentCard({
  tournament,
  onJoin,
  onViewRoom,
  onSubmitResult
}) {
  const fillPct = Math.round(
    tournament.joinedCount / tournament.totalSlots * 100
  );
  const isJoined = MY_MATCHES.some((m) => m.tournamentId === tournament.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border/40 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-lg",
      style: {
        boxShadow: tournament.status === "LIVE" ? "0 0 0 1px oklch(var(--destructive)/0.3), 0 4px 20px oklch(var(--destructive)/0.1)" : void 0
      },
      children: [
        tournament.bannerUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-32", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: tournament.bannerUrl,
              alt: tournament.title,
              className: "w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatusBadge,
              {
                variant: tournament.status === "LIVE" ? "live" : tournament.status === "UPCOMING" ? "upcoming" : "completed"
              }
            ),
            isJoined && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-md text-[10px] font-bold bg-accent/20 text-accent border border-accent/40 uppercase tracking-wider", children: "Joined" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-2 right-3 text-[10px] text-muted-foreground font-mono", children: [
            tournament.gameMode,
            " • ",
            tournament.map,
            " • ",
            tournament.roomType
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-16 bg-gradient-to-br from-primary/20 via-card to-secondary/10 flex items-center justify-between px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatusBadge,
              {
                variant: tournament.status === "LIVE" ? "live" : tournament.status === "UPCOMING" ? "upcoming" : "completed"
              }
            ),
            isJoined && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-md text-[10px] font-bold bg-accent/20 text-accent border border-accent/40 uppercase tracking-wider", children: "Joined" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
            tournament.gameMode,
            " • ",
            tournament.map,
            " • ",
            tournament.roomType
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-base text-foreground tracking-wider mb-3 truncate", children: tournament.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: "Prize Pool" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-foreground", children: [
                "₹",
                tournament.prizePool >= 1e3 ? `${(tournament.prizePool / 1e3).toFixed(0)}K` : tournament.prizePool
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: "Entry" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-foreground", children: [
                "₹",
                tournament.entryFee
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: "Per Kill" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-accent", children: [
                "₹",
                tournament.perKillReward
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                tournament.joinedCount,
                "/",
                tournament.totalSlots,
                " slots"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                fillPct,
                "% filled"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full transition-all",
                style: {
                  width: `${fillPct}%`,
                  background: fillPct >= 90 ? "oklch(var(--destructive))" : "linear-gradient(to right, oklch(var(--primary)), oklch(var(--secondary)))"
                }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: tournament.status === "COMPLETED" && isJoined ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "accent",
              fullWidth: true,
              size: "sm",
              onClick: () => onSubmitResult(tournament),
              "data-ocid": `tournaments.submit_result_button.${tournament.id}`,
              children: "Submit Result"
            }
          ) : tournament.status === "LIVE" && isJoined ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "secondary",
                size: "sm",
                className: "flex-1",
                onClick: () => onViewRoom(tournament),
                "data-ocid": `tournaments.room_button.${tournament.id}`,
                children: "Room Details"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "outline",
                size: "sm",
                className: "flex-1",
                onClick: () => onSubmitResult(tournament),
                "data-ocid": `tournaments.result_button.${tournament.id}`,
                children: "Results"
              }
            )
          ] }) : tournament.status === "COMPLETED" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "ghost",
              fullWidth: true,
              size: "sm",
              "data-ocid": `tournaments.view_button.${tournament.id}`,
              children: "View Results"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "primary",
              fullWidth: true,
              size: "sm",
              disabled: tournament.joinedCount >= tournament.totalSlots,
              onClick: () => onJoin(tournament),
              "data-ocid": `tournaments.join_button.${tournament.id}`,
              children: tournament.joinedCount >= tournament.totalSlots ? "Full" : tournament.status === "LIVE" ? "Join Now →" : "Register"
            }
          ) })
        ] })
      ]
    }
  );
}
function MyMatchCard({ match }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border/40 rounded-2xl p-4 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-5 h-5 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground truncate", children: match.tournamentTitle }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
        "Seat #",
        match.seatNumber,
        " • Entry ₹",
        match.entryFee
      ] }),
      match.kills !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] mt-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-mono font-semibold", children: [
          match.kills,
          " kills"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground mx-1", children: "•" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          "Rank #",
          match.placement
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatusBadge,
        {
          variant: match.status === "LIVE" ? "live" : match.status === "UPCOMING" ? "upcoming" : "completed"
        }
      ),
      match.winnings !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-accent mt-1", children: [
        "+₹",
        match.winnings
      ] })
    ] })
  ] });
}
function TournamentsPage() {
  const [mainTab, setMainTab] = reactExports.useState("TOURNAMENTS");
  const [filterTab, setFilterTab] = reactExports.useState("ALL");
  const [joinTarget, setJoinTarget] = reactExports.useState(null);
  const [roomTarget, setRoomTarget] = reactExports.useState(null);
  const [resultTarget, setResultTarget] = reactExports.useState(null);
  const filtered = filterTab === "ALL" ? ALL_TOURNAMENTS : ALL_TOURNAMENTS.filter((t) => t.status === filterTab);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5 text-primary" }),
        "Tournaments"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 p-1 bg-muted/40 rounded-xl border border-border/30",
          "data-ocid": "tournaments.main_tabs",
          children: [
            ["TOURNAMENTS", "Tournaments"],
            ["MY_MATCHES", "My Matches"]
          ].map(([val, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setMainTab(val),
              className: `flex-1 py-2 rounded-lg text-sm font-display font-semibold transition-all duration-200 ${mainTab === val ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `tournaments.main_tab.${val.toLowerCase()}`,
              children: [
                label,
                val === "MY_MATCHES" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 rounded-full bg-accent/20 text-accent text-[10px]", children: MY_MATCHES.length })
              ]
            },
            val
          ))
        }
      ),
      mainTab === "TOURNAMENTS" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
            "data-ocid": "tournaments.filter_tabs",
            children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setFilterTab(tab.value),
                className: `shrink-0 px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-200 ${filterTab === tab.value ? "bg-primary text-primary-foreground shadow-neon-glow" : "bg-muted/60 text-muted-foreground hover:text-foreground border border-border/40"}`,
                "data-ocid": `tournaments.filter_tab.${tab.value.toLowerCase()}`,
                children: [
                  tab.value === "LIVE" && /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3 h-3 inline mr-1 text-destructive" }),
                  tab.value === "UPCOMING" && /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 inline mr-1" }),
                  tab.label
                ]
              },
              tab.value
            ))
          }
        ),
        filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-12",
            "data-ocid": "tournaments.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-display font-semibold mb-1", children: "No Tournaments Found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Check back soon for new matches!" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "tournaments.list", children: filtered.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": `tournaments.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          TournamentCard,
          {
            tournament: t,
            onJoin: setJoinTarget,
            onViewRoom: setRoomTarget,
            onSubmitResult: setResultTarget
          }
        ) }, t.id)) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "tournaments.my_matches_list", children: MY_MATCHES.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-12",
          "data-ocid": "tournaments.my_matches.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-display font-semibold mb-1", children: "No Joined Matches" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Register for a tournament to see it here." })
          ]
        }
      ) : MY_MATCHES.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": `tournaments.my_match.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(MyMatchCard, { match: m })
        },
        m.tournamentId
      )) })
    ] }),
    joinTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      JoinFlow,
      {
        tournament: joinTarget,
        walletBalance: 12450,
        onClose: () => setJoinTarget(null),
        onSuccess: () => setJoinTarget(null)
      }
    ),
    roomTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RoomDetails,
      {
        tournament: roomTarget,
        onClose: () => setRoomTarget(null)
      }
    ),
    resultTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      MatchResult,
      {
        tournament: resultTarget,
        seatNumber: 42,
        onClose: () => setResultTarget(null)
      }
    )
  ] });
}
export {
  TournamentsPage as default
};
