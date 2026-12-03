import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";

function FeadbackReport() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-start">شماره</TableHead>
          <TableHead className="text-start">نام محصول</TableHead>
          <TableHead className="text-start">نام مشتری</TableHead>
          <TableHead className="text-start">نظریات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>1</TableCell>
          <TableCell></TableCell>
          <TableCell>ریحان</TableCell>
          <TableCell>این محصول بینظیر است</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>1</TableCell>
          <TableCell></TableCell>
          <TableCell>ریحان</TableCell>
          <TableCell>این محصول بینظیر است</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export default FeadbackReport;
