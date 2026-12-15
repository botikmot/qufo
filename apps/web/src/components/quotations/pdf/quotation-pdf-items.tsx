import { Image, StyleSheet, Text, View } from "@react-pdf/renderer";

import type { QuotationPdfData } from "./quotation-pdf-types";

import { formatPdfCurrency } from "@/utils/currency";
import { formatWarranty } from "@/utils/warranty";

const styles = StyleSheet.create({
  table: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 5,
  },

  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    minHeight: 34,
    alignItems: "center",
  },

  headerRow: {
    backgroundColor: "#F8FAFC",
    minHeight: 29,
  },

  headerText: {
    fontSize: 7.5,
    fontWeight: 700,
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  cell: {
    paddingHorizontal: 7,
    paddingVertical: 7,
    fontSize: 8.5,
    color: "#374151",
  },

  number: {
    width: "7%",
    textAlign: "center",
  },

  description: {
    width: "45%",
  },

  qty: {
    width: "10%",
    textAlign: "right",
  },

  unit: {
    width: "10%",
    textAlign: "center",
  },

  price: {
    width: "14%",
    textAlign: "right",
  },

  amount: {
    width: "14%",
    textAlign: "right",
  },

  itemBlock: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  lastItemBlock: {
    borderBottomWidth: 0,
  },

  itemNameRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingTop: 9,
    paddingHorizontal: 7,
  },

  itemImage: {
    width: 34,
    height: 34,
    marginRight: 7,
    borderRadius: 3,
    objectFit: "cover",
  },

  itemName: {
    fontSize: 8.5,
    fontWeight: 700,
    color: "#111827",
    lineHeight: 1.4,
  },

  itemDescriptionRow: {
    flexDirection: "row",
    paddingBottom: 9,
    paddingHorizontal: 7,
  },

  descriptionSpacer: {
    width: "7%",
  },

  itemText: {
    width: "93%",
    paddingHorizontal: 7,
  },

  itemDescription: {
    marginTop: 3,
    fontSize: 7.5,
    color: "#6B7280",
    lineHeight: 1.5,
  },

  warranty: {
    marginTop: 5,
    fontSize: 7.3,
    color: "#475569",
    lineHeight: 1.45,
  },

  warrantyLabel: {
    fontWeight: 700,
    color: "#334155",
  },

  warrantyTerms: {
    marginTop: 3,
    fontSize: 7,
    color: "#64748B",
    lineHeight: 1.5,
  },
});

type Props = {
  data: Pick<QuotationPdfData, "items" | "currency">;
};

export function QuotationPdfItems({ data }: Props) {
  return (
    <View style={styles.table}>
      {/* Table Header */}
      <View style={[styles.row, styles.headerRow]} fixed>
        <Text style={[styles.cell, styles.headerText, styles.number]}>#</Text>

        <Text style={[styles.cell, styles.headerText, styles.description]}>
          Description
        </Text>

        <Text style={[styles.cell, styles.headerText, styles.qty]}>Qty</Text>

        <Text style={[styles.cell, styles.headerText, styles.unit]}>Unit</Text>

        <Text style={[styles.cell, styles.headerText, styles.price]}>Rate</Text>

        <Text style={[styles.cell, styles.headerText, styles.amount]}>
          Amount
        </Text>
      </View>

      {/* Quotation Items */}
      {data.items.map((item, index) => {
        const warranty = formatWarranty(
          item.warrantyDuration,
          item.warrantyUnit,
        );

        const hasDescription = Boolean(item.description?.trim());

        const hasWarranty = Boolean(warranty);

        const hasWarrantyTerms = Boolean(item.warrantyTerms?.trim());

        return (
          <View
            key={item.id}
            style={[
              styles.itemBlock,
              index === data.items.length - 1 ? styles.lastItemBlock : {},
            ]}
          >
            {/* Numerical Columns */}
            <View style={styles.row} wrap={false}>
              <Text style={[styles.cell, styles.number]}>{index + 1}</Text>

              {/* Keep description column aligned */}
              <View style={[styles.cell, styles.description]} />

              <Text style={[styles.cell, styles.qty]}>{item.quantity}</Text>

              <Text style={[styles.cell, styles.unit]}>{item.unit || "-"}</Text>

              <Text style={[styles.cell, styles.price]}>
                {formatPdfCurrency(item.unitPrice, data.currency)}
              </Text>

              <Text style={[styles.cell, styles.amount]}>
                {formatPdfCurrency(item.total, data.currency)}
              </Text>
            </View>

            {/* Product Name */}
            <View style={styles.itemNameRow}>
              {item.imageUrl && (
                <Image src={item.imageUrl} style={styles.itemImage} />
              )}

              <View style={{ flexGrow: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
              </View>
            </View>

            {/* Long Description - Allow Page Breaks */}
            {(hasDescription || hasWarranty || hasWarrantyTerms) && (
              <View style={styles.itemDescriptionRow}>
                <View style={styles.descriptionSpacer} />

                <View style={styles.itemText}>
                  {hasDescription && (
                    <Text style={styles.itemDescription}>
                      {item.description!.trim()}
                    </Text>
                  )}

                  {hasWarranty && (
                    <Text style={styles.warranty}>
                      <Text style={styles.warrantyLabel}>Warranty: </Text>
                      {warranty}
                    </Text>
                  )}

                  {hasWarranty && hasWarrantyTerms && (
                    <Text style={styles.warrantyTerms}>
                      {item.warrantyTerms!.trim()}
                    </Text>
                  )}
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}
