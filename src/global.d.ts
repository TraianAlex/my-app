declare module '*.scss';
declare module '*.sass';
declare module '*.css';

declare module '*.svg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.bmp' {
  const src: string;
  export default src;
}

declare module '@rehooks/component-size' {
  import { RefObject } from 'react';

  export default function useComponentSize(
    ref: RefObject<HTMLElement | null>,
  ): { width: number; height: number };
}

declare module 'levenshtein' {
  export default class Levenshtein {
    constructor(left: string, right: string);
    distance: number;
  }
}

declare module 'react-plotly.js' {
  import { Component } from 'react';

  type PlotParams = {
    data: unknown[];
    layout?: unknown;
    config?: unknown;
    style?: unknown;
    useResizeHandler?: boolean;
    className?: string;
  };

  export default class Plot extends Component<PlotParams> {}
}

declare const process: {
  env: {
    REACT_APP_FIREBASE_STORAGE_BUCKET: any;
    REACT_APP_FIREBASE_AUTH_DOMAIN: any;
    REACT_APP_FIREBASE_API_KEY: any;
    NODE_ENV: 'development' | 'production' | 'test';
    PUBLIC_URL: string;
    REACT_APP_API?: string;
  };
};
