// Name: Some values relative to the window
// ID: Some_values_relative_to_the_window
// Description: Some values relative to the window
// By: GarboMuffin
// Modified by: Ye Chengbing
// License: MIT AND MPL-2.0

/* generated l10n code */
Scratch.translate.setup({
    "zh-cn": {
        "Some numbers": "数值",
        "_width": "宽度",
        "_height": "高度",
        "_stage [dimension]": "舞台的[dimension]",
    }
});
/* end generated l10n code */

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error("Some numbers extension needs to be run unsandboxed");
  }

  class SomeNumbers {
    getInfo() {
      return {
        id: "Some numbers",
        name: Scratch.translate("Some numbers"),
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
  }

  Scratch.extensions.register(new RuntimeOptions());
})(Scratch);