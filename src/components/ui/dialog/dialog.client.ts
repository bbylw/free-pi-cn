import { mount } from "@cloudflare/nimbus-docs/client";

/**
 * Light dismiss for `<dialog closedby="any">` on browsers without the native
 * `closedBy` property (Safari today). Where the native property exists, the
 * attribute already closes the dialog on an outside click, so nothing runs.
 */
if (!("closedBy" in HTMLDialogElement.prototype)) {
  mount("dialog[closedby='any']", (root) => {
    if (!(root instanceof HTMLDialogElement)) return () => {};
    const dialog = root;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  });
}
