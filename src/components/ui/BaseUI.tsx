import React from "react";

interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  style?: React.CSSProperties;
}

export const Heading = ({ level = 2, children, className = "", style = {} }: HeadingProps) => {
  const Tag = `h${level}` as React.ElementType;
  return (
    <Tag
      className={`wp-block-gutenverse-heading guten-element ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
};

interface TextEditorProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const TextEditor = ({ children, className = "", style = {} }: TextEditorProps) => {
  return (
    <div className={`guten-element gutenverse-text-editor ${className}`} style={style}>
      <div className="text-content-inner">{children}</div>
    </div>
  );
};

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary";
  style?: React.CSSProperties;
}

export const Button = ({
  children,
  href = "#",
  className = "",
  variant = "primary",
  style = {},
}: ButtonProps) => {
  return (
    <div className={`guten-element guten-button-wrapper ${className}`}>
      <a
        href={href}
        className={`guten-button guten-button-sm ${variant}`}
        style={style}
      >
        <span>{children}</span>
      </a>
    </div>
  );
};
