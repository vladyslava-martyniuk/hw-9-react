import React from "react";
import stickersData from "./stickers.json";
import { Component } from "react";
import Sticker from "./components/StickerItem/StickerItem";
import Choice from "./components/Choice/Choice";
import StickerList from "./components/StickerList/StickerList";
class App extends Component {
  state = {
    selectedSticker: "",
  };

  handleClick = (label) => {
    this.setState({ selectedSticker: label });
  };

  render() {
    return (
      <div>
        <StickerList stickers={stickersData} handleClick={this.handleClick} />
        <Choice selected={this.state.selectedSticker} />
      </div>
    );
  }
}
export default App;
