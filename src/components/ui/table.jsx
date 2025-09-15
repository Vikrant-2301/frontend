"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Table = React.forwardRef(function Table(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        ref={ref}
        {...otherProps}
      />
    </div>
  );
});

const TableHeader = React.forwardRef(function TableHeader(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableBody = React.forwardRef(function TableBody(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableFooter = React.forwardRef(function TableFooter(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        className
      )}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableRow = React.forwardRef(function TableRow(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      )}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableHead = React.forwardRef(function TableHead(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableCell = React.forwardRef(function TableCell(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      ref={ref}
      {...otherProps}
    />
  );
});

const TableCaption = React.forwardRef(function TableCaption(props, ref) {
  const { className, ...otherProps } = props;
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      ref={ref}
      {...otherProps}
    />
  );
});

Table.displayName = "Table";
TableHeader.displayName = "TableHeader";
TableBody.displayName = "TableBody";
TableFooter.displayName = "TableFooter";
TableRow.displayName = "TableRow";
TableHead.displayName = "TableHead";
TableCell.displayName = "TableCell";
TableCaption.displayName = "TableCaption";

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
};
