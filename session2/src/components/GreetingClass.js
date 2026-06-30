import React, { Component } from "react";

class GreetingClass extends Component {
  render() {
    return (
      <div className="card">
        <h2>Hello, {this.props.username}!</h2>
      </div>
    );
  }
}

export default GreetingClass;