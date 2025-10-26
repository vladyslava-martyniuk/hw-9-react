import React from "react";
import StickerItem from "../StickerItem/StickerItem";

import styled from "styled-components";

const ListWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

class StickerList extends React.Component {
  render() {
    const { stickers, label, handleClick } = this.props;
    return (
      <ListWrapper>
        {stickers.map((sticker, label, index) => (
          <StickerItem
            key={index}
            sticker={sticker}
            label={sticker.label}
            handleClick={handleClick}
          />
        ))}
      </ListWrapper>
    );
  }
}

export default StickerList;
