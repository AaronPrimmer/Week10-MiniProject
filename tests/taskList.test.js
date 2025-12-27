import { describe, expect, test } from "@jest/globals";
import TaskList from "../lib/taskList";
import TaskListItem from "../lib/taskListItem";

describe("TaskList", () => {
  test("TaskList render method returns a list of items", () => {
    const taskItems = [
      new TaskListItem(["Take out trash"]),
      new TaskListItem(["Laundry"], true),
    ];
    const taskList = new TaskList(taskItems);

    expect(taskList.render()).toBe(
      `<ul class="task-list"><li class="tasks-item">Take out trash</li><li class="tasks-item task-item-priority">Laundry</li></ul>`
    );
  });
});
