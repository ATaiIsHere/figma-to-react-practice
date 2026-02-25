import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationButton,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="p-8">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

// ─── Default ───────────────────────────────────────────────────────────────

export const Default: Story = {
  render: () => (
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
};

// ─── With Ellipsis ─────────────────────────────────────────────────────────

export const WithEllipsis: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>1</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>4</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationButton active>5</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>6</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>10</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};

// ─── Previous disabled (first page) ───────────────────────────────────────

export const FirstPage: Story = {
  name: "First Page (Previous disabled)",
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled />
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
};

// ─── Next disabled (last page) ─────────────────────────────────────────────

export const LastPage: Story = {
  name: "Last Page (Next disabled)",
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>1</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationButton>2</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationButton active>3</PaginationButton>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext disabled />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};

// ─── PaginationButton states ───────────────────────────────────────────────

export const ButtonStates: Story = {
  name: "PaginationButton States (Active On / Off)",
  render: () => (
    <div className="flex gap-2">
      <PaginationButton active>Active (On)</PaginationButton>
      <PaginationButton>Inactive (Off)</PaginationButton>
      <PaginationButton disabled>Disabled</PaginationButton>
    </div>
  ),
};

// ─── Interactive demo ──────────────────────────────────────────────────────

export const Interactive: Story = {
  render: () => {
    const [page, setPage] = React.useState(1);
    const total = 5;

    return (
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-neutral-500">
          Current page: <strong>{page}</strong>
        </p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              />
            </PaginationItem>
            {Array.from({ length: total }).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationButton
                  active={page === i + 1}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </PaginationButton>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                disabled={page === total}
                onClick={() => setPage((p) => Math.min(total, p + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    );
  },
};
