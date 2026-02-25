import figma from "@figma/code-connect";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationButton,
  PaginationPrevious,
  PaginationNext,
} from "./Pagination";

/**
 * Figma componentPropertyDefinitions（Pagination — 133:11358）
 *
 * | Figma Property | Type    | Figma 枚舉值         | Sub-component     | Notes                              |
 * |----------------|---------|---------------------|-------------------|------------------------------------|
 * | Type           | VARIANT | Previous, Next      | PaginationPrevious / PaginationNext | modelled as separate sub-components |
 * | State          | VARIANT | Regular, Disabled   | disabled prop     | State=Disabled → disabled=true     |
 *
 * Figma componentPropertyDefinitions（Pagination Button — 133:12195）
 *
 * | Figma Property | Type    | Figma 枚舉值 | React prop | TypeScript type |
 * |----------------|---------|-------------|------------|-----------------|
 * | Active         | VARIANT | On, Off     | active     | boolean         |
 */

// Pagination Previous button (Type=Previous)
figma.connect(
  PaginationPrevious,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=133-11358",
  {
    variant: { Type: "Previous" },
    props: {
      disabled: figma.enum("State", {
        Regular: false,
        Disabled: true,
      }),
    },
    example: ({ disabled }) => <PaginationPrevious disabled={disabled} />,
  }
);

// Pagination Next button (Type=Next)
figma.connect(
  PaginationNext,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=133-11358",
  {
    variant: { Type: "Next" },
    props: {
      disabled: figma.enum("State", {
        Regular: false,
        Disabled: true,
      }),
    },
    example: ({ disabled }) => <PaginationNext disabled={disabled} />,
  }
);

// Pagination Button (page number)
figma.connect(
  PaginationButton,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=133-12195",
  {
    props: {
      active: figma.enum("Active", {
        On: true,
        Off: false,
      }),
    },
    example: ({ active }) => (
      <PaginationButton active={active}>1</PaginationButton>
    ),
  }
);

// Full Pagination usage example
figma.connect(
  Pagination,
  "https://www.figma.com/design/awmp5bjhM7himC7J6CFNZJ/?node-id=133-11358",
  {
    example: () => (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem>
            <PaginationButton active>1</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationButton>2</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationButton>3</PaginationButton>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
  }
);
