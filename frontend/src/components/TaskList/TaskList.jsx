import React from "react";

import AcceptTask from "./AcceptTask.jsx";
import NewTask from "./NewTask.jsx";
import CompleteTask from "./CompleteTask.jsx";
import FailedTask from "./FailedTask.jsx";

const TaskList = ({ data }) => {
  return (
    <div
      id="tasklist"
      className="h-[59%] overflow-x-auto flex items-center justify-start w-full gap-5 py-4 flex-nowrap mt-10"
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              userId={data._id}
              taskIndex={idx}
            />
          );
        }

        if (elem.newTask) {
          return (
            <NewTask key={idx} data={elem} userId={data._id} taskIndex={idx} />
          );
        }

        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />;
        }

        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />;
        }
      })}
    </div>
  );
};

export default TaskList;
