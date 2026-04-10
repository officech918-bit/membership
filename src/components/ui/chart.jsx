import { cn } from "@/lib/utils";
import { TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ChartContainer = ({ children, className, config }) => (
  <div className={cn("flex min-h-[250px] w-full flex-col items-center justify-center text-center", className)}>
    {children}
  </div>
);

const ChartTooltip = Tooltip;

const ChartTooltipContent = ({ active, payload, label, labelFormatter, hideLabel = false, labelClassName, labelKey, formatter, indicator = "dot", hideIndicator = false, className, nameKey }) => {
  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null;
    }

    const [item] = payload;
    const key = `${labelKey || item.dataKey || item.name || "value"}`;
    const itemConfig = config && config[key];
    const value =
      !labelKey && typeof label === "string"
        ? (config && config[label]?.label) || label
        : itemConfig?.label;

    if (labelFormatter) {
      return <div className={cn("font-medium", labelClassName)}>{labelFormatter(value, payload)}</div>;
    }

    if (!value) {
      return null;
    }

    return <div className={cn("font-medium", labelClassName)}>{value}</div>;
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className={cn("grid min-w-[8rem] gap-1.5 rounded-lg border bg-background px-3 py-2 text-xs shadow-lg", className)}>
      {!hideLabel && tooltipLabel}
      <div className="grid gap-1.5">
        {payload.map((value, index) => {
          const key = `${nameKey || value.name || value.dataKey || "value"}`;
          const itemConfig = config && config[key];
          const indicatorColor = itemConfig?.color;

          return (
            <div
              key={index}
              className={cn(
                "flex w-[7.1875rem] flex-wrap items-center gap-1.5 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-[--color]",
                !hideIndicator && "gap-2"
              )}
            >
              {formatter && value.value !== undefined && value.name ? (
                formatter(value.value, value.name, value, index, itemConfig)
              ) : (
                <>
                  {itemConfig?.icon ? (
                    <itemConfig.icon />
                  ) : (
                    !hideIndicator && (
                      <div
                        className={cn(
                          "h-2.5 w-2.5 shrink-0 rounded-[2px] border-[--color-border]",
                          indicator === "dot" && "rounded-full",
                          indicator === "line" && "w-1 h-2.5",
                          indicator === "dashed" && "w-1 border-dashed"
                        )}
                        style={
                          {
                            "--color": indicatorColor,
                            "--color-border": indicatorColor,
                          }
                        }
                      />
                    )
                  )}
                  <div
                    className={cn(
                      "flex flex-1 justify-between gap-1 leading-none",
                      !hideLabel && "min-w-0"
                    )}
                  >
                    <div
                      className={cn("truncate", !hideLabel && "text-muted-foreground")}
                    >
                      {itemConfig?.label || value.name}
                    </div>
                    {value.value && (
                      <div className={cn("font-mono font-medium tabular-nums", itemConfig?.color && "text-[--color]")} style={{ "--color": itemConfig?.color }}>
                        {value.value.toLocaleString()}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ChartLegend = ({ payload, verticalAlign = "bottom", className, hideIcon = false, nameKey }) => {
  const { config } = React.useContext(ChartContext);

  if (!payload?.length) {
    return null;
  }

  return (
    <div className={cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className)}>
      {payload.map((entry) => {
        const key = `${nameKey || entry.dataKey || "value"}`;
        const itemConfig = config && config[key];

        return (
          <div
            key={key}
            className={cn(
              "flex items-center gap-1.5 text-sm",
              !itemConfig?.color && "text-muted-foreground"
            )}
          >
            {entry.color && !hideIcon && (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: entry.color }}
              />
            )}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
};

const ChartLegendContent = ({ payload, verticalAlign = "bottom", className, hideIcon = false, nameKey }) => {
  const { config } = React.useContext(ChartContext);

  if (!payload?.length) {
    return null;
  }

  return (
    <div className={cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className)}>
      {payload.map((entry) => {
        const key = `${nameKey || entry.dataKey || "value"}`;
        const itemConfig = config && config[key];

        return (
          <div
            key={key}
            className={cn(
              "flex items-center gap-1.5 text-sm",
              !itemConfig?.color && "text-muted-foreground"
            )}
          >
            {entry.color && !hideIcon && (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: entry.color }}
              />
            )}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
};

const ChartContext = React.createContext(null);

const ChartStyle = ({ id, config }) => {
  const context = React.useContext(ChartContext);

  React.useEffect(() => {
    const root = window.document.documentElement;
    if (id) {
      root.style.setProperty(`--color-${id}`, context?.color || "");
    }

    return () => {
      if (id) {
        root.style.removeProperty(`--color-${id}`);
      }
    };
  }, [context, id]);

  return null;
};

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const config = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(var(--chart-2))",
  },
};

function ChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="desktop" fill="var(--color-desktop)" />
        <Bar dataKey="mobile" fill="var(--color-mobile)" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, ChartComponent };




