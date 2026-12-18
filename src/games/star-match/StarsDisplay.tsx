import React from 'react';
import { utils } from './utils';

export const StarsDisplay = (props) => (
  <div className="stars-display" aria-label={`${props.count} stars`}>
    {/* <div className="star-count">{props.count}</div> */}
    <div className="stars">
      {utils.range(1, props.count).map((starId) => (
        <span key={starId} className="star" aria-hidden="true" />
      ))}
    </div>
  </div>
);
