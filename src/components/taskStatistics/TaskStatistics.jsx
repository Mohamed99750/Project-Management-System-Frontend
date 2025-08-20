/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import { fetchTasks } from "../../api/taskApi";
import { setTasks, setLoading } from "../../slices/taskSlice";
import styles from "./TaskStatistics.module.css"; // استيراد الـ CSS module

const TaskStatistics = () => {
  const dispatch = useDispatch();
  const { tasks, isLoading } = useSelector((state) => state.tasks);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    dispatch(setLoading(true));
    fetchTasks(token)
      .then((tasks) => {
        dispatch(setTasks(tasks));
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  }, [dispatch]);

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  const todoCount = tasks.filter((task) => task.status === "to-do").length;
  const inProgressCount = tasks.filter((task) => task.status === "in-progress").length;
  const doneCount = tasks.filter((task) => task.status === "done").length;

  const data = [
    { name: "To Do", value: todoCount },
    { name: "In Progress", value: inProgressCount },
    { name: "Done", value: doneCount },
  ];

  const COLORS = ["#FFBB28", "#00C49F", "#FF8042"];

  return (
    <div className={styles["chart-container"]}>
      <h2 className={styles.title}>Task Statistics</h2>

      <PieChart width={500} height={500} className={styles["pie-chart"]}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={150}
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default TaskStatistics;
