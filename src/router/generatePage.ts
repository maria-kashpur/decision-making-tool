import type { BlockMap } from "./types";

export function generatePage (
  PageComponent: (props: any) => string,
  blocks: BlockMap = {}
)  {
  return (props: any) => {
    const resolvedBlocks: Record<string, string> = {};

    for (const [key, blockFn] of Object.entries(blocks)) {
      resolvedBlocks[key] = blockFn(props);
    }

    return PageComponent({
      ...props,
      ...resolvedBlocks,
    });
  };
};