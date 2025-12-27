import { describe, expect, test } from "@jest/globals";
import TaskListItem from "../lib/taskListItem";

describe("TaskListItem", () => {
  test("TaskListItem render method returns a normal priority list item", () => {
    const taskListItem = new TaskListItem(["Do laundry"], false);
    expect(taskListItem.render()).toBe(
      `<li class="tasks-item">Do laundry</li>`
    );
  });

  test("TaskListItem render method returns a high priority list item", () => {
    const taskListItem = new TaskListItem(["Take out trash"], true);
    expect(taskListItem.render()).toBe(
      `<li class="tasks-item task-item-priority">Take out trash</li>`
    );
  });
});
