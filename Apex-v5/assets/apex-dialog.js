import { Zn, er, Yn } from "./index-DtI0eHtB.js";
const React = er(Zn()),
  { jsx, jsxs } = Yn();

// A modal dialog enters the browser's top layer, even inside a transformed route.
export function ApexDialog({
  title,
  message,
  onDismiss,
  children,
  footer,
  anchor,
}) {
  const ref = React.useRef(null),
    id = React.useId(),
    outside = React.useRef(false);
  React.useLayoutEffect(() => {
    const node = ref.current,
      view = window.visualViewport;
    const place = () => {
      const w = view?.width ?? innerWidth,
        h = view?.height ?? innerHeight;
      const rect = anchor?.current?.getBoundingClientRect();
      const side = rect && w >= 1024;
      node.style.setProperty(
        "--inset",
        side ? Math.max(12, w - rect.right) + "px" : "12px",
      );
      Object.assign(node.style, {
        left: (view?.offsetLeft || 0) + "px",
        top: (view?.offsetTop || 0) + "px",
        width: w + "px",
        height: h + "px",

        justifyItems: side ? "end" : "center",
      });
      if (node.contains(document.activeElement))
        document.activeElement.scrollIntoView({ block: "nearest" });
    };
    place();
    node.showModal();
    window.addEventListener("resize", place);
    view?.addEventListener("resize", place);
    view?.addEventListener("scroll", place);
    return () => {
      window.removeEventListener("resize", place);
      view?.removeEventListener("resize", place);
      view?.removeEventListener("scroll", place);
      node.close();
    };
  }, [anchor]);
  return jsx("dialog", {
    ref,
    "aria-labelledby": id,
    className: "apex-layer" + (anchor ? " check-layer" : ""),
    onCancel: (event) => {
      event.preventDefault();
      onDismiss();
    },
    onPointerDown: (e) => {
      outside.current = e.target === e.currentTarget;
    },
    onClick: (e) => {
      if (e.target === e.currentTarget && outside.current) onDismiss();
    },
    children: jsxs("div", {
      className: "apex-frame",
      children: [
        jsxs("header", {
          children: [
            jsx("h2", { id, children: title }),
            jsx("button", {
              type: "button",
              "aria-label": "Close",
              onClick: onDismiss,
              children: "×",
            }),
          ],
        }),
        children,
        footer &&
          jsxs("footer", {
            children: [
              message &&
                jsx("p", {
                  role: "alert",
                  className: "text-xs text-status-over mb-2",
                  children: message,
                }),
              footer,
            ],
          }),
      ],
    }),
  });
}

export function CheckInDialog({
  open,
  onOpenChange,
  icon,
  title,
  children,
  footer,
  message,
}) {
  const anchor = React.useRef(null);
  return jsxs("div", {
    children: [
      jsxs("button", {
        type: "button",
        ref: anchor,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        onClick: () => onOpenChange(true),
        className:
          "press flex w-full items-center justify-between rounded-2xl border bg-card p-4 shadow-card",
        children: [
          jsxs("span", {
            className: "flex items-center gap-2 font-bold",
            children: [icon, title],
          }),
          jsx("span", { "aria-hidden": true, children: "›" }),
        ],
      }),
      open &&
        jsx(ApexDialog, {
          anchor,
          title,
          footer,
          message,
          onDismiss: () => onOpenChange(false),
          children,
        }),
    ],
  });
}
