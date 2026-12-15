import React from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Link, useNavigate } from "react-router-dom";
import type { CatalogPageData } from "./catalog";
import { Footer } from "./Footer";

export function CatalogPage({ page }: { page: CatalogPageData }) {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const compact = width < 1024;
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
              <ImageBackground source={{ uri: item.image }} style={[styles.cardImage, { height: cardWidth * (compact ? 0.76 : 0.66) }]} imageStyle={{ borderRadius: 18 }} resizeMode="cover">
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
        <Footer />
      </View>
    </ScrollView>
  );
}

const styles: any = {
  page: { flex: 1, backgroundColor: "#f5f8fd" },
  hero: { justifyContent: "flex-end", backgroundColor: "#ffffff", overflow: "hidden" },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(15,30,85,.76)" },
  heroContent: { paddingTop: 115, paddingBottom: 65, maxWidth: 850 },
  eyebrow: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 2 },
  heroTitle: { color: "#fff", fontWeight: "500", letterSpacing: -2, marginTop: 17, maxWidth: 680 },
  description: { color: "#e8effd", fontSize: 14, lineHeight: 23, marginTop: 13, maxWidth: 570 },
  body: { paddingTop: 37, paddingBottom: 55 },
  sectionLabel: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 2 },
  heading: { color: "#0f1f3d", fontSize: 28, fontWeight: "500", marginTop: 8 },
  intro: { color: "#718198", fontSize: 12, lineHeight: 19, marginTop: 6, marginBottom: 24 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  card: { minWidth: 0 },
  cardImage: { width: "100%", justifyContent: "space-between", padding: 10, backgroundColor: "#dce7f6" },
  tag: { alignSelf: "flex-start", color: "#fff", backgroundColor: "rgba(15,30,85,.78)", paddingHorizontal: 8, paddingVertical: 6, borderRadius: 5, fontSize: 8, fontWeight: "500", letterSpacing: 1 },
  arrow: { alignSelf: "flex-end", width: 29, height: 29, borderRadius: 18, backgroundColor: "rgba(15,30,85,.72)", alignItems: "center", justifyContent: "center" },
  arrowText: { color: "#fff", fontSize: 16 },
  cardTitle: { color: "#0f1f3d", fontSize: 13, fontWeight: "500", marginTop: 9 },
  cardDetail: { color: "#7a899e", fontSize: 10, lineHeight: 15, marginTop: 4 },
  note: { flexDirection: "row", alignItems: "center", gap: 18, backgroundColor: "#fff", borderWidth: 1, borderColor: "#e2e9f2", borderRadius: 16, padding: 22, marginTop: 12 },
  noteTitle: { color: "#0f1f3d", fontSize: 20, fontWeight: "500", marginTop: 8 },
  noteCopy: { color: "#718198", fontSize: 11, lineHeight: 18, marginTop: 5, maxWidth: 600 },
  action: { color: "#fff", backgroundColor: "#2f52d8", paddingTop: 13, paddingBottom: 13, paddingLeft: 16, paddingRight: 16, borderRadius: 24, overflow: "hidden", fontSize: 10, fontWeight: "500", textDecorationLine: "none" },
};
