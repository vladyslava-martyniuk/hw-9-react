import React from "react";
import styled from "styled-components";

const StickerWrapper = styled.img`
  width: 80px;
  height: 80px;
  margin: 10px;
  cursor: pointer;
  border-radius: 10px;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;

class Sticker extends React.Component {
  render() {
    const { sticker, handleClick } = this.props;
    return (
      <StickerWrapper
        src={sticker.img}
        title={sticker.label}
        onClick={() => handleClick(sticker.label)}
      />
    );
  }
}

export default Sticker;
