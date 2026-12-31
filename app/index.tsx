import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../src/theme';

type Screen = 'home' | 'create' | 'dogs' | 'profile' | 'settings';
export default function Home() {
  const { colors, mode, setMode } = useTheme();
  const [screen, setScreen] = useState<Screen>('home');
  const [when, setWhen] = useState('30 minutter');
  const [duration, setDuration] = useState('30 minutter');
  const [dogName, setDogName] = useState('Emir');
  const [breed, setBreed] = useState('Golden Retriever');
  const [walkCreated, setWalkCreated] = useState(false);
  const [joined, setJoined] = useState(false);
  const styles = makeStyles(colors);
  const Button = ({title, onPress, secondary=false}: any) => <Pressable onPress={onPress} style={[styles.button, secondary && styles.secondary]}><Text style={[styles.buttonText, secondary && {color: colors.text}]}>{title}</Text></Pressable>;
  const Choice = ({value, current, onPress}: any) => <Pressable onPress={onPress} style={[styles.choice, current===value && styles.selected]}><Text style={{color: colors.text, fontWeight:'600'}}>{value}</Text></Pressable>;
  return <View style={styles.page}>
    <View style={styles.header}><Text style={styles.logo}>HUNDEAPP</Text><Pressable onPress={()=>setScreen('settings')}><Text style={styles.link}>Indstillinger</Text></Pressable></View>
    <ScrollView contentContainerStyle={{paddingBottom:30}} showsVerticalScrollIndicator={false}>
      {screen==='home' && <>
        <Text style={styles.heading}>Skal vi gå en tur?</Text>
        <Pressable onPress={()=>setScreen('profile')} style={styles.card}>
          <Text style={styles.cardTitle}>{dogName}</Text><Text style={styles.muted}>{breed} · Rediger profil</Text>
        </Pressable>
        <Button title="Jeg går en tur!" onPress={()=>setScreen('create')} />
        <Text style={styles.section}>Gåture i nærheden</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bella</Text><Text style={styles.muted}>2 km væk · Starter om 20 minutter</Text>
          <Text style={styles.body}>En hyggelig tur i skoven.</Text>
          <Button title={joined ? 'Du deltager' : 'Jeg vil gerne med'} onPress={()=>setJoined(!joined)} secondary={joined}/>
        </View>
        {walkCreated && <View style={styles.card}><Text style={styles.success}>Din gåtur er oprettet</Text><Text style={styles.body}>Starter {when.toLowerCase()} · {duration}</Text></View>}
      </>}
      {screen==='create' && <>
        <Button title="← Tilbage" onPress={()=>setScreen('home')} secondary/>
        <Text style={styles.heading}>Opret gåtur</Text><Text style={styles.section}>Hvornår går du?</Text>
        <View style={styles.choices}>{['Nu','30 minutter','1 time'].map(v=><Choice key={v} value={v} current={when} onPress={()=>setWhen(v)}/>)}</View>
        <Text style={styles.section}>Hvor lang skal turen være?</Text>
        <View style={styles.choices}>{['15 minutter','30 minutter','60 minutter'].map(v=><Choice key={v} value={v} current={duration} onPress={()=>setDuration(v)}/>)}</View>
        <View style={styles.card}><Text style={styles.cardTitle}>Dit nærområde</Text><Text style={styles.muted}>Din præcise adresse vises ikke offentligt.</Text></View>
        <Button title="Opret gåtur" onPress={()=>{setWalkCreated(true);setScreen('home')}}/>
      </>}
      {screen==='dogs' && <>
        <Text style={styles.heading}>Hunde i nærheden</Text>
        {['Bella · Beagle · 3 år','Luna · Labrador · 2 år','Max · Cocker Spaniel · 4 år'].map(x=><View key={x} style={styles.card}><Text style={styles.cardTitle}>{x}</Text></View>)}
      </>}
      {screen==='profile' && <>
        <Button title="← Tilbage" onPress={()=>setScreen('home')} secondary/>
        <Text style={styles.heading}>Hundens profil</Text><Text style={styles.section}>Hundens navn</Text><TextInput value={dogName} onChangeText={setDogName} style={styles.input}/>
        <Text style={styles.section}>Race</Text><TextInput value={breed} onChangeText={setBreed} style={styles.input}/>
        <Button title="Gem profil" onPress={()=>setScreen('home')}/>
      </>}
      {screen==='settings' && <>
        <Button title="← Tilbage" onPress={()=>setScreen('home')} secondary/>
        <Text style={styles.heading}>Udseende</Text><Text style={styles.muted}>Vælg hvordan appen skal se ud.</Text>
        {(['light','dark','auto'] as const).map(v=><Choice key={v} value={v==='light'?'Lyst tema':v==='dark'?'Mørkt tema':'Automatisk'} current={mode==='light'?'Lyst tema':mode==='dark'?'Mørkt tema':'Automatisk'} onPress={()=>setMode(v)}/>)}
      </>}
    </ScrollView>
    <View style={styles.nav}>{(['home','dogs','create','profile','settings'] as Screen[]).map((s,i)=><Pressable key={s} onPress={()=>setScreen(s)}><Text style={[styles.navText,screen===s && styles.active]}>{['Hjem','Hunde','+ Gåtur','Profil','Tema'][i]}</Text></Pressable>)}</View>
  </View>;
}
const makeStyles = (c:any) => StyleSheet.create({
 page:{flex:1,backgroundColor:c.bg,paddingHorizontal:20,paddingTop:58},
 header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:30},
 logo:{fontSize:21,fontWeight:'900',letterSpacing:1,color:'#278447'},link:{color:c.muted,fontWeight:'600'},
 heading:{fontSize:27,fontWeight:'800',color:c.text,marginBottom:20},section:{fontSize:17,fontWeight:'700',color:c.text,marginTop:22,marginBottom:12},
 card:{backgroundColor:c.card,borderRadius:16,padding:17,marginBottom:15,borderWidth:1,borderColor:c.border},
 cardTitle:{fontSize:18,fontWeight:'700',color:c.text},muted:{color:c.muted,marginTop:5},body:{color:c.text,marginTop:12},
 button:{backgroundColor:'#278447',borderRadius:14,padding:17,alignItems:'center',marginTop:12},buttonText:{color:'#fff',fontSize:16,fontWeight:'800'},
 secondary:{backgroundColor:c.card,borderWidth:1,borderColor:c.border},choices:{flexDirection:'row',gap:8,flexWrap:'wrap'},
 choice:{padding:13,borderRadius:12,backgroundColor:c.card,borderWidth:1,borderColor:c.border,marginBottom:8},
 selected:{borderColor:'#278447',borderWidth:2},input:{backgroundColor:c.card,color:c.text,padding:14,borderRadius:12,borderWidth:1,borderColor:c.border},
 nav:{flexDirection:'row',justifyContent:'space-between',paddingVertical:16,borderTopWidth:1,borderColor:c.border},
 navText:{fontSize:12,color:c.muted,fontWeight:'600'},active:{color:'#278447'},success:{color:'#278447',fontWeight:'800'}
});
