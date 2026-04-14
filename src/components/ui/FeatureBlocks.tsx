import React from "react";

interface ImageBoxProps {
  src: string;
  title: string;
  description: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ImageBox = ({ src, title, description, className = "", style = {} }: ImageBoxProps) => {
  return (
    <div className={`guten-image-box guten-element style-default ${className}`} style={style}>
      <div className="inner-container">
        <div className="image-box-header">
          <img src={src} alt={title} className="gutenverse-image-box-filled" />
        </div>
        <div className="image-box-body">
          <div className="body-inner">
            <h3 className="body-title">
              <span>{title}</span>
            </h3>
            <p className="body-description">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface IconBoxProps {
  icon: string;
  title: string;
  description: string;
  className?: string;
  style?: React.CSSProperties;
}

export const IconBox = ({ icon, title, description, className = "", style = {} }: IconBoxProps) => {
  return (
    <div className={`guten-icon-box icon-position-left ${className}`} style={style}>
      <div className="guten-icon-box-wrapper">
        <div className="icon-box icon-box-header">
          <div className="icon">
             {/* We can use an icon font or SVG here */}
             <i className={icon}></i>
          </div>
        </div>
        <div className="icon-box icon-box-body">
          <h3 className="title">{title}</h3>
          <p className="icon-box-description">{description}</p>
        </div>
      </div>
    </div>
  );
};
