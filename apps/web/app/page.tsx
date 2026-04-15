import Image, { type ImageProps } from "next/image";
import { formatPhoneNumber } from "@repo/utils/format";
import styles from "./page.module.css";
import { Card } from "@repo/ui/card";

export default function Home() {
  return (
    <div className={styles.page}>
      <Card href="#" title="Dunya">
        {formatPhoneNumber("+994517673768")}
      </Card>
    </div>
  );
}
