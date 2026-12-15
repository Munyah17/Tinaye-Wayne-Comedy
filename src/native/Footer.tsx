import React from "react";
import {Image,StyleSheet,Text,View,useWindowDimensions} from "react-native";
import {Link} from "react-router-dom";
import {logoUrl} from "./logo";

const groups:[string,[string,string][]][]=[
["EXPLORE",[["Watch","/watch"],["Films","/films"],["Series","/series"],["Stories","/stories"],["Live","/live"]]],
["MORE",[["Shorts","/shorts"],["Events","/events"],["Comedians","/comedians"],["Get the mobile app","/apps"]]],
["ACCOUNT",[["Sign in","/signin"],["Your account","/account"],["Administration","/admin"]]],
];

export function Footer(){
 const {width}=useWindowDimensions();
 if(width<1024)return null;
 return <View style={s.footer}>
  <View style={s.top}>
   <View style={s.brandCol}>
    {logoUrl?<Image source={{uri:logoUrl}} style={s.logo} accessibilityLabel="Tinaye Wayne"/>:null}
    <Text style={s.tag}>Comedy, films, series and live experiences. From Zimbabwe to the world.</Text>
   </View>
   <View style={s.cols}>
    {groups.map(([title,links])=><View key={title} style={s.col}><Text style={s.heading}>{title}</Text>{links.map(([label,path])=><Link key={path} to={path} style={s.link}>{label}</Link>)}</View>)}
   </View>
  </View>
  <View style={s.bottom}>
   <Text style={s.copy}>© {new Date().getFullYear()} Tinaye Wayne. All rights reserved.</Text>
  </View>
 </View>
}

const s:any=StyleSheet.create({
 footer:{marginTop:50,paddingHorizontal:"7%",paddingTop:45,paddingBottom:30,borderTopWidth:1,borderColor:"#e2e9f2",backgroundColor:"#f8fafd"},
 top:{flexDirection:"row",gap:60,flexWrap:"wrap"} as any,
 brandCol:{maxWidth:270,gap:12},
 brand:{color:"#0f1f3d",fontSize:14,fontWeight:"500",letterSpacing:2},
 logo:{width:150,height:40,resizeMode:"contain"},
 tag:{color:"#8a99b3",fontSize:11,lineHeight:18},
 cols:{flexDirection:"row",gap:55,flexWrap:"wrap"} as any,
 col:{gap:11,minWidth:110},
 heading:{color:"#2f52d8",fontSize:9,fontWeight:"500",letterSpacing:2},
 link:{color:"#45597a",fontSize:11,textDecorationLine:"none"},
 bottom:{marginTop:35,paddingTop:20,borderTopWidth:1,borderColor:"#e2e9f2"},
 copy:{color:"#8a99b3",fontSize:10}
});
