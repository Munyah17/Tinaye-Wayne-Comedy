import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase, useAuth } from "./auth";

export function SignInScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { configured } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const next = new URLSearchParams(location.search).get("next");
  async function submit() {
    if (!supabase) { setError("Supabase is not configured. Add the public Supabase URL and publishable key to the Vite environment."); return; }
    setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "signin") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        navigate(next?.startsWith("/") ? next : "/account", { replace: true });
      } else {
        const { data, error: authError } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { display_name: displayName.trim() } } });
        if (authError) throw authError;
        if (data.session) navigate("/account", { replace: true });
        else setMessage("Your account has been created. Check your email to confirm your address, then sign in.");
      }
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }
  return <ScrollView style={styles.page} contentContainerStyle={[styles.content,{paddingBottom:90}]} keyboardShouldPersistTaps="handled">
    <View style={styles.panel}>
      <Link to="/" style={styles.back}>← Back to the show</Link>
      <Text style={styles.eyebrow}>YOUR TINAYE WAYNE ACCOUNT</Text>
      <Text style={styles.title}>{mode === "signin" ? "Good to have\nyou back." : "Join the\ngood times."}</Text>
      <Text style={styles.copy}>One account for your comedy, memberships and event tickets.</Text>
      <View style={styles.tabs}>
        <Pressable onPress={() => { setMode("signin"); setError(""); setMessage(""); }} style={[styles.tab, mode === "signin" && styles.activeTab]}><Text style={[styles.tabText, mode === "signin" && styles.activeTabText]}>Sign in</Text></Pressable>
        <Pressable onPress={() => { setMode("signup"); setError(""); setMessage(""); }} style={[styles.tab, mode === "signup" && styles.activeTab]}><Text style={[styles.tabText, mode === "signup" && styles.activeTabText]}>Create account</Text></Pressable>
      </View>
      {!configured && <Text style={styles.error}>Supabase is not configured. Account access will be available after the public Supabase environment variables are set.</Text>}
      {mode === "signup" && <View style={styles.field}><Text style={styles.label}>YOUR NAME</Text><TextInput value={displayName} onChangeText={setDisplayName} placeholder="How should we call you?" placeholderTextColor="#8a99b3" style={styles.input} maxLength={80} /></View>}
      <View style={styles.field}><Text style={styles.label}>EMAIL ADDRESS</Text><TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#8a99b3" autoCapitalize="none" keyboardType="email-address" autoComplete="email" style={styles.input} /></View>
      <View style={styles.field}><Text style={styles.label}>PASSWORD</Text><TextInput value={password} onChangeText={setPassword} placeholder="At least 8 characters" placeholderTextColor="#8a99b3" secureTextEntry autoComplete={mode === "signin" ? "current-password" : "new-password"} style={styles.input} /></View>
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      {!!message && <Text accessibilityRole="text" style={styles.success}>{message}</Text>}
      <Pressable onPress={submit} disabled={busy || !configured} style={({ pressed }) => [styles.submit, (busy || !configured) && styles.disabled, pressed && styles.pressed]}><Text style={styles.submitText}>{busy ? "Please wait…" : mode === "signin" ? "Sign in to your account  ↗" : "Create my account  ↗"}</Text></Pressable>
      <Text style={styles.footnote}>By continuing, you agree to use this platform responsibly. Account access is secured by Supabase.</Text>
    </View>
    <View style={styles.aside}><Text style={styles.asideEyebrow}>FROM HARARE, WITH LAUGHTER</Text><Text style={styles.asideTitle}>Stay close to{"\nthe punchline."}</Text><Text style={styles.asideMark}>TW</Text></View>
  </ScrollView>;
}
const styles=StyleSheet.create({
 page:{flex:1,backgroundColor:"#ffffff"},content:{minHeight:"100%",padding:24,flexDirection:"row",flexWrap:"wrap",alignItems:"stretch",justifyContent:"center",gap:20},
 panel:{width:"100%",maxWidth:560,backgroundColor:"#ffffff",borderColor:"#e2e9f2",borderWidth:1,borderRadius:20,padding:compactPadding(),marginVertical:20},
 back:{color:"#2f52d8",fontSize:11,textDecorationLine:"none",marginBottom:35},
 eyebrow:{color:"#2f52d8",fontSize:9,fontWeight:"500",letterSpacing:2},
 title:{color:"#0f1f3d",fontSize:48,lineHeight:50,fontWeight:"500",letterSpacing:-2,marginTop:20},
 copy:{color:"#45597a",fontSize:13,lineHeight:21,marginTop:13,maxWidth:400},
 tabs:{flexDirection:"row",gap:8,backgroundColor:"#eef3fc",padding:5,borderRadius:16,marginTop:25,marginBottom:22},
 tab:{flex:1,paddingVertical:12,borderRadius:14,alignItems:"center"},
 activeTab:{backgroundColor:"#2f52d8"},
 tabText:{color:"#45597a",fontSize:11,fontWeight:"500"},
 activeTabText:{color:"#fff"},
 field:{marginBottom:15},
 label:{color:"#5a6b85",fontSize:9,fontWeight:"500",letterSpacing:1.4,marginBottom:8},
 input:{height:48,borderRadius:14,borderWidth:1,borderColor:"#d5dfed",backgroundColor:"#ffffff",color:"#0f1f3d",paddingHorizontal:14,fontSize:13},
 submit:{backgroundColor:"#2f52d8",borderRadius:24,paddingVertical:15,alignItems:"center",marginTop:6},
 submitText:{color:"#fff",fontSize:11,fontWeight:"500"},
 disabled:{opacity:.45},pressed:{opacity:.82},
 error:{color:"#d93a30",fontSize:11,lineHeight:17,marginBottom:12},
 success:{color:"#16803c",fontSize:11,lineHeight:17,marginBottom:12},
 footnote:{color:"#8a99b3",fontSize:9,lineHeight:15,marginTop:18},
 aside:{width:"100%",maxWidth:560,minHeight:230,backgroundColor:"#2f52d8",borderRadius:20,padding:28,justifyContent:"space-between",marginVertical:20},
 asideEyebrow:{color:"#cfe0ff",fontSize:9,fontWeight:"500",letterSpacing:2},
 asideTitle:{color:"#fff",fontSize:35,fontWeight:"500",lineHeight:38,letterSpacing:-1},
 asideMark:{color:"#cfe0ff",fontSize:68,fontWeight:"500",alignSelf:"flex-end",opacity:.5}
});
function compactPadding(){return 28;}
