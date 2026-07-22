"use client";

import React, { useEffect, useRef } from "react";
import type { ApexOptions } from "apexcharts";

const series = [
  {
    name: "Revenue",
    data: [
      [new Date("2026-05-01T00:00:00").getTime(), 12800],
      [new Date("2026-05-02T00:00:00").getTime(), 18400],
      [new Date("2026-05-03T00:00:00").getTime(), 16100],
      [new Date("2026-05-04T00:00:00").getTime(), 22600],
      [new Date("2026-05-05T00:00:00").getTime(), 21400],
      [new Date("2026-05-06T00:00:00").getTime(), 27100],
      [new Date("2026-05-07T00:00:00").getTime(), 24800],
    ],
  },
  {
    name: "Orders",
    data: [
      [new Date("2026-05-01T00:00:00").getTime(), 9200],
      [new Date("2026-05-02T00:00:00").getTime(), 11800],
      [new Date("2026-05-03T00:00:00").getTime(), 10400],
      [new Date("2026-05-04T00:00:00").getTime(), 14300],
      [new Date("2026-05-05T00:00:00").getTime(), 13200],
      [new Date("2026-05-06T00:00:00").getTime(), 17100],
      [new Date("2026-05-07T00:00:00").getTime(), 15400],
    ],
  },
];

const options: ApexOptions = {
  chart: {
    type: "area",
    height: 286,
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: "var(--font-geist-sans)",
    animations: {
      enabled: true,
      speed: 700,
      animateGradually: {
        enabled: true,
        delay: 90,
      },
    },
  },
  colors: ["var(--primary)", "var(--chart-3)"],
  dataLabels: { enabled: false },
  stroke: {
    curve: "smooth",
    width: 3,
    lineCap: "round",
  },
  fill: {
    type: "gradient",
    gradient: {
      shadeIntensity: 0.9,
      opacityFrom: 0.36,
      opacityTo: 0.03,
      stops: [0, 90, 100],
    },
  },
  markers: {
    size: 0,
    strokeWidth: 3,
    hover: {
      size: 6,
    },
  },
  grid: {
    borderColor: "var(--border)",
    strokeDashArray: 4,
    padding: {
      left: 12,
      right: 18,
      top: 10,
      bottom: 0,
    },
  },
  xaxis: {
    type: "datetime",
    labels: {
      datetimeUTC: false,
      format: "MMM dd",
      style: {
        colors: "var(--muted-foreground)",
        fontSize: "12px",
        fontWeight: 600,
      },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    labels: {
      formatter: (value) => `$${Math.round(value / 1000)}k`,
      style: {
        colors: "var(--muted-foreground)",
        fontSize: "12px",
        fontWeight: 600,
      },
    },
  },
  tooltip: {
    theme: "light",
    x: {
      format: "MMM dd, yyyy",
    },
    y: {
      formatter: (value, opts) =>
        opts?.seriesIndex === 0
          ? `$${value.toLocaleString()}`
          : `${Math.round(value / 100)} orders`,
    },
  },
  legend: {
    show: true,
    position: "top",
    horizontalAlign: "right",
    fontSize: "12px",
    fontWeight: 700,
    labels: {
      colors: "var(--foreground)",
    },
    markers: {
      size: 6,
      strokeWidth: 0,
    },
  },
};

export function WeeklyCommerceAreaChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    let chartInstance: any = null;

    import("apexcharts").then(({ default: ApexCharts }) => {
      if (!isMounted || !chartRef.current) return;

      chartInstance = new ApexCharts(chartRef.current, {
        ...options,
        series,
      });
      chartInstance.render();
    });

    return () => {
      isMounted = false;
      if (chartInstance) {
        try {
          chartInstance.destroy();
        } catch (e) {
          console.warn("ApexCharts destroy error ignored:", e);
        }
      }
    };
  }, []);

  return (
    <div className="mt-6 rounded-2xl bg-muted/35 p-2">
      <div ref={chartRef} style={{ minHeight: "286px" }} />
    </div>
  );
}
