import { useCallback, useEffect, useRef } from "react";

interface StudioLivePreviewProps {
  document: string;
  title: string;
  className: string;
}

// Keep the browsing context alive while replacing our escaped, script-free document.
export function StudioLivePreview({ document: html, title, className }: StudioLivePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const initialHtml = useRef(html);
  const appliedHtml = useRef(initialHtml.current);

  const syncDocument = useCallback(() => {
    const frame = iframeRef.current;
    const current = frame?.contentDocument;
    const frameWindow = frame?.contentWindow;
    if (!current?.body || !frameWindow || appliedHtml.current === html) return;

    const next = new DOMParser().parseFromString(html, "text/html");
    const { scrollX, scrollY } = frameWindow;
    // Keep existing font links when unchanged to avoid reloading fonts on every keystroke.
    const currentLinks = Array.from(current.head.querySelectorAll("link"));
    const nextLinks = Array.from(next.head.querySelectorAll("link"));
    const sameLinks =
      currentLinks.map((link) => link.outerHTML).join("") ===
      nextLinks.map((link) => link.outerHTML).join("");
    for (const node of Array.from(current.head.children)) {
      if (!sameLinks || node.tagName !== "LINK") node.remove();
    }
    for (const node of Array.from(next.head.children)) {
      if (!sameLinks || node.tagName !== "LINK")
        current.head.appendChild(current.importNode(node, true));
    }
    for (const attribute of Array.from(current.body.attributes))
      current.body.removeAttribute(attribute.name);
    for (const attribute of Array.from(next.body.attributes))
      current.body.setAttribute(attribute.name, attribute.value);
    current.body.replaceChildren(
      ...Array.from(next.body.childNodes).map((node) => current.importNode(node, true)),
    );
    frameWindow.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    appliedHtml.current = html;
  }, [html]);

  useEffect(syncDocument, [syncDocument]);

  return (
    <iframe
      ref={iframeRef}
      data-testid="studio-generated-preview"
      title={title}
      srcDoc={initialHtml.current}
      onLoad={syncDocument}
      sandbox="allow-same-origin allow-forms"
      className={className}
    />
  );
}
