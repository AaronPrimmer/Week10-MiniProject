import Component from "./component";

class Header extends Component {
  render() {
    return `<h2>TODO Today</h2><p>${new Date().toDateString()}</p>`;
  }
}

export default Header;
