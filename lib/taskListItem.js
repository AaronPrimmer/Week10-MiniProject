import Component from "./component";

class TaskListItem extends Component {
  constructor(children, priority = false) {
    super(children);
    this.priority = priority;
  }

  render() {
    let classNames = "tasks-item";
    if (this.priority) {
      classNames += " task-item-priority";
    }
    return `<li class="${classNames}">${this.renderInnerHTML()}</li>`;
  }
}

export default TaskListItem;
