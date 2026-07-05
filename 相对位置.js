// Name: Some values relative to the window
// ID: Some_values_relative_to_the_window
// Description: Some values relative to the window
// By: GarboMuffin
// Modified by: Ye Chengbing
// License: MIT AND MPL-2.0

/* generated l10n code */
Scratch.translate.setup({
    "zh-cn": {
        "_width": "宽度",
        "_height": "高度",
        "_stage [dimension]": "舞台的[dimension]",
        "_set stage size width: [width] height: [height]": "将舞台大小设为宽[width] 高[height]"
    }
});
/* end generated l10n code */

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error("Runtime Options extension needs to be run unsandboxed");
  }

  class RuntimeOptions {
    getInfo() {
      return {
        id: "runtimeoptions",
        name: Scratch.translate("Runtime Options"),
        color1: "#8c9abf",
        color2: "#7d8aab",
        color3: "#6f7b99",
        blocks: [
          {
            opcode: "getDimension",
            text: Scratch.translate("stage [dimension]"),
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              dimension: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "width",
                menu: "dimension",
              },
            },
          },
          {
            opcode: "setDimensions",
            text: Scratch.translate("set stage size width: [width] height: [height]"),
            blockType: Scratch.BlockType.COMMAND,
            arguments: {
              width: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "480",
              },
              height: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "360",
              },
            },
          },
        ],
        menus: {
          dimension: {
            acceptReporters: true,
            items: [
              {
                text: Scratch.translate("width"),
                value: "width",
              },
              {
                text: Scratch.translate("height"),
                value: "height",
              },
            ],
          },
        },
      };
    }

    getDimension({ dimension }) {
      if (dimension === "width") {
        return Scratch.vm.runtime.stageWidth;
      } else if (dimension === "height") {
        return Scratch.vm.runtime.stageHeight;
      }
      return 0;
    }

    setDimensions({ width, height }) {
      width = Scratch.Cast.toNumber(width);
      height = Scratch.Cast.toNumber(height);
      Scratch.vm.setStageSize(width, height);
    }
  }

  Scratch.extensions.register(new RuntimeOptions());
})(Scratch);