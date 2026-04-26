import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a7 as X, a as cn } from "./index-BQuUBJvS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg"
};
function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
  size = "md"
}) {
  const overlayRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: overlay click handled via keyboard in useEffect
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: overlayRef,
        className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm",
        onClick: handleOverlayClick,
        "data-ocid": "modal.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "dialog",
          {
            open: true,
            className: cn(
              "relative w-full bg-card border border-border/60 rounded-2xl shadow-2xl m-0",
              "animate-in slide-in-from-bottom-4 duration-300",
              sizeClasses[size],
              className
            ),
            "aria-labelledby": title ? "modal-title" : void 0,
            children: [
              (title || description) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between px-5 pt-5 pb-4 border-b border-border/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  title && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      id: "modal-title",
                      className: "text-base font-display font-bold text-foreground",
                      children: title
                    }
                  ),
                  description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: description })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "ml-3 shrink-0 text-muted-foreground hover:text-foreground transition-colors",
                    "aria-label": "Close modal",
                    "data-ocid": "modal.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
                  }
                )
              ] }),
              !title && !description && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10",
                  "aria-label": "Close modal",
                  "data-ocid": "modal.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4", children })
            ]
          }
        )
      }
    )
  );
}
export {
  Check as C,
  Lock as L,
  Modal as M
};
