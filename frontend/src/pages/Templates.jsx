
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { templates } from "../Data/templates";

const sampleInvoice = {
  invoiceTitle: "INVOICE",
  invoiceNumber: "INV-001",
  issueDate: "22 Oct 2026",
  dueDate: "29 Oct 2026",

  business: {
    name: "YOUR BRAND",
    address: "Business address",
    email: "hello@company.com",
  },

  client: {
    name: "Client Name",
    email: "client@example.com",
    address: "Client address",
  },

  items: [
    { id: 1, name: "Website Design", qty: 1, price: 5000 },
    { id: 2, name: "Development", qty: 1, price: 8000 },
    { id: 3, name: "Consulting", qty: 1, price: 2000 },
  ],

  tax: 0,
  discount: 0,
  notes: "Thank you for your business.",
  footerText: "Thank you for choosing us!",
};

// Original invoice dimensions
const PREVIEW_WIDTH = 794;

// Desktop settings
const DESKTOP_FRAME_HEIGHT = 560;

// Preview spacing
const PREVIEW_PADDING = 16;

// Responsive Invoice Thumbnail
const InvoiceThumbnail = ({ Component, invoice }) => {
  const containerRef = useRef(null);
  const invoiceRef = useRef(null);

  const [containerWidth, setContainerWidth] = useState(0);
  const [invoiceHeight, setInvoiceHeight] = useState(0);

  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 639px)").matches
  );

  // Detect mobile and desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");

    const handleScreenChange = (event) => {
      setIsMobile(event.matches);
    };

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleScreenChange
      );
    };
  }, []);

  // Measure available container width
  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Measure actual invoice height
  useEffect(() => {
    const element = invoiceRef.current;

    if (!element) return;

    const measureHeight = () => {
      const actualHeight = Math.max(
        element.scrollHeight,
        element.offsetHeight
      );

      setInvoiceHeight((previous) =>
        previous === actualHeight
          ? previous
          : actualHeight
      );
    };

    measureHeight();

    const observer = new ResizeObserver(measureHeight);

    observer.observe(element);

    return () => observer.disconnect();
  }, [Component, invoice]);

  // Available width
  const availableWidth = Math.max(0, containerWidth);

  // Available desktop height
  const availableDesktopHeight =
    DESKTOP_FRAME_HEIGHT - PREVIEW_PADDING * 2;

  // Calculate responsive scale
  const scale =
    containerWidth > 0 && invoiceHeight > 0
      ? isMobile
        ? availableWidth / PREVIEW_WIDTH
        : Math.min(
            availableWidth / PREVIEW_WIDTH,
            availableDesktopHeight / invoiceHeight
          )
      : 0;

  // Scaled invoice dimensions
  const scaledWidth = PREVIEW_WIDTH * scale;
  const scaledHeight = invoiceHeight * scale;

  // Mobile preview automatically grows
  const mobileFrameHeight =
    scaledHeight + PREVIEW_PADDING * 2;

  // Final preview height
  const frameHeight = isMobile
    ? mobileFrameHeight
    : DESKTOP_FRAME_HEIGHT;

  return (
    <div
      className="flex w-full shrink-0 items-center justify-center bg-gray-100"
      style={{
        height: `${frameHeight}px`,
        padding: `${PREVIEW_PADDING}px`,
      }}
    >
      {/* Preview Container */}
      <div
        ref={containerRef}
        className="flex h-full w-full items-center justify-center"
      >
        {/* Scaled Invoice Wrapper */}
        <div
          className="relative shrink-0"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          {/* Original Invoice */}
          <div
            ref={invoiceRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${PREVIEW_WIDTH}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              visibility:
                invoiceHeight > 0 && containerWidth > 0
                  ? "visible"
                  : "hidden",
            }}
          >
            {Component && (
              <Component invoice={invoice} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Templates = () => {
  const navigate = useNavigate();

  // Use selected template
  const handleUseTemplate = (templateId) => {
    navigate(
      `/create-invoice?template=${encodeURIComponent(templateId)}`
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Preview selected template
  const handlePreview = (templateId) => {
    navigate(
      `/create-invoice?template=${encodeURIComponent(
        templateId
      )}&preview=true`
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Hero Section */}
      <header className="flex flex-col items-center px-5 py-20">
        <p className="text-sm font-bold text-blue-700">
          TEMPLATE GALLERY
        </p>

        <h1 className="mt-5 text-center text-4xl font-semibold md:text-6xl">
          Find your perfect invoice style
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-7 text-gray-700">
          Six professionally designed templates. Fully
          customizable, polished, and ready for your business.
        </p>
      </header>

      {/* Template Gallery */}
      <section className="border-y border-gray-300 bg-gray-50 px-5 py-10 md:py-20">
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Explore our templates
              </h2>

              <p className="mt-2 text-gray-600">
                Choose a design that fits your brand.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {templates.length} Templates
            </span>
          </div>

          {/* Template Grid */}
          <div className="grid grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {templates.map((template) => {
              const TemplateComponent = template.Component;

              return (
                <article
                  key={template.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* Invoice Thumbnail */}
                  <InvoiceThumbnail
                    Component={TemplateComponent}
                    invoice={sampleInvoice}
                  />

                  {/* Template Details */}
                  <div className="flex flex-1 flex-col p-5">

                    {/* Template Name */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {template.name}
                      </h3>

                      <span
                        className={`rounded-full border-t-4 px-2 py-1 text-xs font-medium ${template.color} ${template.accent}`}
                      >
                        {template.id}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-2 text-sm text-gray-600">
                      {template.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-auto flex gap-3 pt-5">

                      <button
                        type="button"
                        onClick={() =>
                          handlePreview(template.id)
                        }
                        className="flex-1 rounded-xl border border-gray-300 px-3 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                      >
                        Preview
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleUseTemplate(template.id)
                        }
                        className="flex-1 rounded-xl bg-blue-700 px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                      >
                        Use Template
                      </button>

                    </div>
                  </div>

                </article>
              );
            })}

          </div>
        </div>
      </section>
    </>
  );
};

export default Templates;
