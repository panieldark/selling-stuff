import { sampleInquiries, sampleItems } from "@/lib/sample-data";
import type { Inquiry, SaleItem } from "@/lib/types";

type Store = {
  items: SaleItem[];
  inquiries: Inquiry[];
};

declare global {
  var __saleStore: Store | undefined;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getMockStore() {
  if (!global.__saleStore) {
    global.__saleStore = {
      items: clone(sampleItems),
      inquiries: clone(sampleInquiries),
    };
  }

  return global.__saleStore;
}
