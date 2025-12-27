import Component from "./component";

class TaskList extends Component {
  constructor(children) {
    super(children);
  }

  render() {
    return `<ul class="task-list">${this.renderInnerHTML()}</ul>`;
  }
}

export default TaskList;
