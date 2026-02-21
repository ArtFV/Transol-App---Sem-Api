import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Line, Circle, Polyline, Text as SvgText } from "react-native-svg";
import Colors from "@/constants/colors";
import { ChartDataPoint } from "@/services/fakeApi";

interface SimpleChartProps {
  data: ChartDataPoint[];
}

export function SimpleChart({ data }: SimpleChartProps) {
  if (data.length === 0) return null;

  const chartWidth = 280;
  const chartHeight = 180;
  const padLeft = 35;
  const padRight = 15;
  const padTop = 10;
  const padBottom = 30;
  const innerW = chartWidth - padLeft - padRight;
  const innerH = chartHeight - padTop - padBottom;

  const tempValues = data.map((d) => d.temperature);
  const humValues = data.map((d) => d.humidity);
  const allValues = [...tempValues, ...humValues];
  const minVal = Math.floor(Math.min(...allValues) / 10) * 10;
  const maxVal = Math.ceil(Math.max(...allValues) / 10) * 10;
  const range = maxVal - minVal || 1;

  const getX = (i: number) => padLeft + (i / (data.length - 1)) * innerW;
  const getY = (v: number) => padTop + innerH - ((v - minVal) / range) * innerH;

  const tempPoints = data.map((d, i) => `${getX(i)},${getY(d.temperature)}`).join(" ");
  const humPoints = data.map((d, i) => `${getX(i)},${getY(d.humidity)}`).join(" ");

  const yTicks = [minVal, minVal + range * 0.25, minVal + range * 0.5, minVal + range * 0.75, maxVal];

  return (
    <View style={styles.container}>
      <View style={styles.chartCard}>
        <Svg width={chartWidth} height={chartHeight}>
          {yTicks.map((tick, i) => {
            const y = getY(tick);
            return (
              <React.Fragment key={i}>
                <Line x1={padLeft} y1={y} x2={chartWidth - padRight} y2={y} stroke={Colors.borderLight} strokeWidth={1} strokeDasharray="4,4" />
                <SvgText x={padLeft - 6} y={y + 4} fontSize={10} fill={Colors.textTertiary} textAnchor="end">
                  {Math.round(tick)}
                </SvgText>
              </React.Fragment>
            );
          })}

          {data.map((d, i) => (
            <SvgText key={i} x={getX(i)} y={chartHeight - 8} fontSize={10} fill={Colors.textTertiary} textAnchor="middle">
              {d.time}
            </SvgText>
          ))}

          <Polyline points={humPoints} fill="none" stroke={Colors.chartLine2} strokeWidth={2} strokeDasharray="6,4" />
          {data.map((d, i) => (
            <Circle key={`h${i}`} cx={getX(i)} cy={getY(d.humidity)} r={4} fill={Colors.chartLine2} />
          ))}

          <Polyline points={tempPoints} fill="none" stroke={Colors.chartLine1} strokeWidth={2} />
          {data.map((d, i) => (
            <Circle key={`t${i}`} cx={getX(i)} cy={getY(d.temperature)} r={5} fill={Colors.chartLine1} />
          ))}
        </Svg>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.chartLine1 }]} />
          <Text style={styles.legendText}>Temperatura (°C)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDash, { backgroundColor: Colors.chartLine2 }]} />
          <Text style={styles.legendText}>Umidade (%)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 12,
  },
  chartCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: "center",
  },
  legend: {
    alignItems: "center",
    gap: 6,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendDash: {
    width: 14,
    height: 2,
    borderRadius: 1,
  },
  legendText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
});
