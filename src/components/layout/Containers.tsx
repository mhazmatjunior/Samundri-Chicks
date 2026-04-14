import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  boxed?: boolean;
}

export const Section = ({
  children,
  className = "",
  style = {},
  id = "",
  boxed = true,
}: SectionProps) => {
  return (
    <div className={`section-wrapper ${className}`} style={{ ...style, minHeight: style.minHeight }} id={id}>
      <section
        className={`wp-block-gutenverse-section guten-element guten-section ${
          boxed ? "layout-boxed" : "layout-fullwidth"
        } align-stretch`}
        style={{ minHeight: "inherit" }}
      >
        <div className="guten-container guten-column-gap-no" style={{ minHeight: "inherit" }}>
          {children}
        </div>
      </section>
    </div>
  );
};

interface ColumnProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  width?: {
    desktop?: number;
    tablet?: number;
    mobile?: number;
  };
}

export const Column = ({ children, className = "", style = {}, width }: ColumnProps) => {
  const columnStyle: any = {
    ...style,
    "--col-w-desktop": width?.desktop ? `${width.desktop}%` : "100%",
    "--col-w-tablet": width?.tablet ? `${width.tablet}%` : (width?.desktop ? `${width.desktop}%` : "100%"),
    "--col-w-mobile": width?.mobile ? `${width.mobile}%` : "100%",
  };

  return (
    <div
      className={`wp-block-gutenverse-column guten-element guten-column ${className}`}
      style={columnStyle}
    >
      <div className="guten-column-wrapper">{children}</div>
    </div>
  );
};
