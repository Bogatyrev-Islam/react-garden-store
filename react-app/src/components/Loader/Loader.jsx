import React from "react";
import ContentLoader from "react-content-loader";

const Loader = ({ ...rest }) => (
  <ContentLoader
    height="400"
    width="100%"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    {...rest}
  >
    <rect x="0" y="0" rx="0" ry="0" width="100" height="100" />
  </ContentLoader>
);

export default Loader;
