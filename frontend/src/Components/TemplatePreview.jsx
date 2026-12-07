
import { useEffect, useRef, useState } from "react";

const INVOICE_WIDTH = 794;

const TemplatePreview = ({
  Component,
  invoice,
  contentHeight = 1123,
}) => {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const availableWidth = Math.max(0, containerWidth - 32);
  const availableHeight = 528;

  const scale = Math.min(
    availableWidth / INVOICE_WIDTH,
    availableHeight / contentHeight
  );

  const scaledWidth = INVOICE_WIDTH * scale;
  const scaledHeight = contentHeight * scale;

  return (
    <div
      ref={containerRef}
      className="flex h-[560px] w-full items-center justify-center overflow-hidden bg-gray-100 p-4"
    >
      {containerWidth > 0 && (
        <div
          style={{
            width: scaledWidth,
            height: scaledHeight,
            position: "relative",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: INVOICE_WIDTH,
              position: "absolute",
              top: 0,
              left: 0,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <Component invoice={invoice} />
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatePreview;
