import React from "react";
import styled from "styled-components";
import { Component } from "react";

const ChoiceWrapper = styled.div`
  margin-top: 20px;
  font-size: 20px;
  font-weight: bold;
`;

class Choice extends React.Component {
  render() {
    const { selected } = this.props;
    return <ChoiceWrapper>Обраний стікер: {selected || "немає"}</ChoiceWrapper>;
  }
}

export default Choice;
