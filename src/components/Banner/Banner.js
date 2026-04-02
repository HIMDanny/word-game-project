import React from 'react';

function Banner({ children, status }) {
  return <div className={['banner', status].join(' ').trim()}>{children}</div>;
}

export default Banner;
