import ReactECharts from "echarts-for-react";

function GanttChart({ history }) {
  // Convert MongoDB data into timeline data
  const timelineData = history
    .slice()
    .reverse() // Oldest -> Newest
    .map((item) => ({
      time: new Date(item.createdAt).toLocaleTimeString(),
      state: item.di1,
    }));

  const option = {
    // Industrial background
    backgroundColor: "#1e1e1e",

    title: {
      show: false,
    },

    tooltip: {
      trigger: "item",
      formatter: function (params) {
        const item = timelineData[params.dataIndex];

        return `
          <b>Time:</b> ${item.time}<br/>
          <b>DI1:</b> ${item.state}
        `;
      },
    },

    grid: {
      left: 0,
      right: 0,
      top: 5,
      bottom: 5,
      containLabel: false,
    },

    // X Axis (Hidden)
    xAxis: {
      type: "category",
      data: timelineData.map((item) => item.time),

      boundaryGap: false,

      axisLabel: {
        show: false,
      },

      axisTick: {
        show: false,
      },

      axisLine: {
        show: false,
      },

      splitLine: {
        show: false,
      },
    },

    // Y Axis (Hidden)
    yAxis: {
      type: "category",
      data: [""],

      axisLabel: {
        show: false,
      },

      axisTick: {
        show: false,
      },

      axisLine: {
        show: false,
      },

      splitLine: {
        show: false,
      },
    },

    series: [
      {
        type: "custom",

        renderItem: function (params, api) {
          const index = params.dataIndex;

          // Current rectangle position
          const start = api.coord([index, 0]);

          // Next rectangle position
          const end =
            index < timelineData.length - 1
              ? api.coord([index + 1, 0])
              : [start[0] + 15, start[1]];

          // Width between current and next point
          const width = end[0] - start[0];

          const state = timelineData[index].state;

          return {
            type: "rect",

            shape: {
              // Small overlap removes tiny gaps
              x: start[0] - 0.5,
              y: start[1] - 10,
              width: width + 1,
              height: 20,
            },

            style: {
              fill: state === 1 ? "#00C853" : "#FFD600",

              // No borders between rectangles
              stroke: "none",
            },
          };
        },

        data: timelineData,
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{
        height: "70px",
        width: "100%",
      }}
    />
  );
}

export default GanttChart;