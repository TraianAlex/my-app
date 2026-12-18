import React from 'react';
import Plot from 'react-plotly.js';

type StockChartProps = {
  xValues: string[];
  yValues: Array<string | number>;
  positive?: boolean;
};

export const StockChart = ({
  xValues,
  yValues,
  positive = true,
}: StockChartProps) => {
  const color = positive ? '#128a4b' : '#c2413b';

  return (
    <Plot
      data={[
        {
          x: xValues,
          y: yValues.map((value) => Number(value)),
          type: 'scatter',
          mode: 'lines',
          line: { color, width: 2.4, shape: 'spline' },
          hovertemplate: '%{x}<br>$%{y:.2f}<extra></extra>',
        },
      ]}
      layout={{
        autosize: true,
        margin: { l: 12, r: 52, t: 8, b: 36 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        hovermode: 'x unified',
        showlegend: false,
        xaxis: {
          showgrid: false,
          zeroline: false,
          fixedrange: true,
          tickfont: { color: '#6b7280', size: 11 },
        },
        yaxis: {
          side: 'right',
          gridcolor: '#eef1f4',
          zeroline: false,
          fixedrange: true,
          tickprefix: '$',
          tickfont: { color: '#6b7280', size: 11 },
        },
      }}
      config={{ displayModeBar: false, responsive: true }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
    />
  );
};
