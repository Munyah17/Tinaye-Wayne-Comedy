import React from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Link, useNavigate } from "react-router-dom";
import type { CatalogPageData } from "./catalog";

export function CatalogPage({ page }: { page: CatalogPageData }) {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const compact = width < 760;
  const gap = compact ? 11 : 18;
  const inner = compact ? width - 40 : width * 0.86;
  const columns = compact ? 2 : Math.max(4, Math.round(inner / 300));
  const cardWidth = (inner - gap * (columns - 1)) / columns;
  return (
    <ScrollView style={styles.page} contentContainerStyle={{paddingBottom:85}} showsVerticalScrollIndicator={false}>
      <ImageBackground source={{ uri: page.image }} style={[styles.hero, { minHeight: compact ? 430 : 500 }]} resizeMode="cover">
        <View style={styles.heroShade} />
        <View style={[styles.heroContent, { paddingHorizontal: compact ? 24 : "8%" }]}>
          <Text style={styles.eyebrow}>{page.eyebrow}</Text>
          <Text style={[styles.heroTitle, { fontSize: compact ? 43 : 64, lineHeight: compact ? 48 : 68 }]}>{page.title}</Text>
          <Text style={styles.description}>{page.description}</Text>
        </View>
      </ImageBackground>
      <View style={[styles.body, { paddingHorizontal: compact ? 20 : "7%" }]}>
        <Text style={styles.sectionLabel}>DISCOVER</Text>
        <Text style={styles.heading}>{page.heading}</Text>
        <Text style={styles.intro}>{page.intro}</Text>
        <View style={[styles.grid, { columnGap: gap, rowGap: compact ? 19 : 25 }]}>
          {page.items.map((item) => (
            <Pressable key={item.title} onPress={() => navigate(item.href)} accessibilityRole="button" accessibilityLabel={item.title} style={({ pressed }: any) => [styles.card, { width: cardWidth, opacity: pressed ? 0.84 : 1 }]}>
              <ImageBackground source={{ uri: item.image }} style={[styles.cardImage, { height: cardWidth * (compact ? 0.76 : 0.66) }]} imageStyle={{ borderRadius: 12 }} resizeMode="cover">
                <Text style={styles.tag}>{item.tag}</Text>
                <View style={styles.arrow}><Text style={styles.arrowText}>↗</Text></View>
              </ImageBackground>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDetail}>{item.detail}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.note}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>STAY TUNED</Text>
            <Text style={styles.noteTitle}>{page.noteTitle}</Text>
            <Text style={styles.noteCopy}>{page.note}</Text>
          </View>
          <Link to={page.href} style={styles.action}>{page.action}  ↗</Link>
        </View>
        <View style={styles.footer}>
          <Text style={styles.brand}>TINAYE WAYNE</Text>
          <Text style={styles.footerCopy}>Films, series and live experiences. Zimbabwe to the world.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles: any = {
  page: { flex: 1, backgroundColor: "#f5f8fd" },
  hero: { justifyContent: "flex-end", backgroundColor: "#0b1d39", overflow: "hidden" },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(5,17,36,.76)" },
  heroContent: { paddingTop: 115, paddingBottom: 65, maxWidth: 850 },
  eyebrow: { color: "#8fb8ff", fontSize: 9, fontWeight: "900", letterSpacing: 2 },
  heroTitle: { color: "#fff", fontWeight: "900", letterSpacing: -2, marginTop: 17, maxWidth: 680 },
  description: { color: "#dce6f5", fontSize: 14, lineHeight: 23, marginTop: 13, maxWidth: 570 },
  body: { paddingTop: 37, paddingBottom: 55 },
  sectionLabel: { color: "#3977d5", fontSize: 9, fontWeight: "900", letterSpacing: 2 },
  heading: { color: "#10213b", fontSize: 28, fontWeight: "900", marginTop: 8 },
  intro: { color: "#718198", fontSize: 12, lineHeight: 19, marginTop: 6, marginBottom: 24 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  card: { minWidth: 0 },
  cardImage: { width: "100%", justifyContent: "space-between", padding: 10, backgroundColor: "#dce7f6" },
  tag: { alignSelf: "flex-start", color: "#fff", backgroundColor: "rgba(7,22,45,.78)", paddingHorizontal: 8, paddingVertical: 6, borderRadius: 5, fontSize: 8, fontWeight: "900", letterSpacing: 1 },
  arrow: { alignSelf: "flex-end", width: 29, height: 29, borderRadius: 18, backgroundColor: "rgba(7,22,45,.72)", alignItems: "center", justifyContent: "center" },
  arrowText: { color: "#fff", fontSize: 16 },
  cardTitle: { color: "#172b48", fontSize: 13, fontWeight: "800", marginTop: 9 },
  cardDetail: { color: "#7a899e", fontSize: 10, lineHeight: 15, marginTop: 4 },
  note: { flexDirection: "row", alignItems: "center", gap: 18, backgroundColor: "#fff", borderWidth: 1, borderColor: "#e2e9f2", borderRadius: 16, padding: 22, marginTop: 12 },
  noteTitle: { color: "#10213b", fontSize: 20, fontWeight: "900", marginTop: 8 },
  noteCopy: { color: "#718198", fontSize: 11, lineHeight: 18, marginTop: 5, maxWidth: 600 },
  action: { color: "#fff", backgroundColor: "#2868d7", paddingTop: 13, paddingBottom: 13, paddingLeft: 16, paddingRight: 16, borderRadius: 24, overflow: "hidden", fontSize: 10, fontWeight: "900", textDecorationLine: "none" },
  footer: { paddingTop: 30, marginTop: 35, borderTopWidth: 1, borderColor: "#e2e9f2" },
  brand: { color: "#172b48", fontSize: 12, fontWeight: "900", letterSpacing: 2 },
  footerCopy: { color: "#7a899e", fontSize: 10, marginTop: 8 }
};
